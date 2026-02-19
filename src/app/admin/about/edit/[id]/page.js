"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import RichTextEditor from "../../../components/RichTextEditor";

export default function EditAboutDepartmentPage() {
  const { id } = useParams();
  const router = useRouter();

  const [subs, setSubs] = useState([]);
  const [subDepartmentId, setSubDepartmentId] = useState("");
  const [content, setContent] = useState("");
  const [images, setImages] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [loading, setLoading] = useState(true);

  /* ---------- LOAD DATA ---------- */
  useEffect(() => {
    Promise.all([
      fetch("/api/admin/sub-departments/list").then(r => r.json()),
      fetch(`/api/admin/about/get?id=${id}`).then(r => r.json()),
    ]).then(([subsData, about]) => {
      setSubs(subsData);
      setSubDepartmentId(about.sub_department_id);
      setContent(about.content);
      setExistingImages(about.images || []);
      setLoading(false);
    });
  }, [id]);

  /* ---------- UPDATE ---------- */
  const update = async () => {
    if (!subDepartmentId || content.trim() === "") {
      Swal.fire("Required", "Department & content required", "warning");
      return;
    }

    const fd = new FormData();
    fd.append("id", id);
    fd.append("sub_department_id", subDepartmentId);
    fd.append("content", content);
    images.forEach(img => fd.append("images", img));

    Swal.fire({
      title: "Updating About Department...",
      allowOutsideClick: false,
      didOpen: () => Swal.showLoading(),
    });

    const res = await fetch("/api/admin/about/update", {
      method: "POST",
      body: fd,
    });

    Swal.close();

    if (res.ok) {
      Swal.fire({
        icon: "success",
        title: "Updated Successfully",
        timer: 1500,
        showConfirmButton: false,
      });

      setTimeout(() => {
        router.replace("/admin/about/manage");
      }, 1500);
    } else {
      Swal.fire("Error", "Update failed", "error");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-100 p-6">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">

        {/* HEADER */}
        <div className="bg-gradient-to-r from-blue-600 to-cyan-500 p-6 text-white">
          <h1 className="text-2xl font-bold">Edit About Department</h1>
          <p className="text-white/80 text-sm">
            Update department description & slider
          </p>
        </div>

        <div className="p-6 space-y-5">

          {/* DEPARTMENT */}
          <select
            value={subDepartmentId}
            onChange={e => setSubDepartmentId(e.target.value)}
            className="w-full rounded-xl border p-3 bg-gray-50"
          >
            <option value="">-- Select Department --</option>
            {subs.map(s => (
              <option key={s.id} value={s.id}>
                {s.department} → {s.sub_department}
              </option>
            ))}
          </select>

          {/* EXISTING IMAGES */}
          {existingImages.length > 0 && (
            <div>
              <p className="font-semibold mb-2">Existing Slider Images</p>
              <div className="grid grid-cols-3 gap-3">
                {existingImages.map(img => (
                  <img
                    key={img.id}
                    src={img.image}
                    className="rounded-lg h-28 object-cover"
                  />
                ))}
              </div>
            </div>
          )}

          {/* ADD MORE IMAGES */}
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={e => setImages([...e.target.files])}
            className="w-full rounded-xl border p-3"
          />

          {/* RICH TEXT */}
          <RichTextEditor value={content} onChange={setContent} />

          <button
            onClick={update}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold shadow-lg"
          >
            Update About Department
          </button>
        </div>
      </div>
    </div>
  );
}
