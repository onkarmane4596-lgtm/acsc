// Script to auto-generate all remaining department API endpoints
const fs = require('fs').promises;
const path = require('path');

// Module configurations
const modules = [
    {
        name: 'photo-gallery',
        table: 'dept_photo_gallery',
        fields: {
            required: ['title', 'description'],
            optional: [],
            file: 'image'
        },
        hasReorder: true
    },
    {
        name: 'syllabus-workload',
        table: 'dept_syllabus',
        fields: {
            required: ['program', 'semester'],
            optional: [],
            files: ['syllabus_pdf', 'workload_pdf']
        },
        hasReorder: true
    },
    {
        name: 'skill-course',
        table: 'dept_skill_courses',
        fields: {
            required: ['course_name', 'duration', 'description'],
            optional: [],
            file: 'syllabus_pdf'
        },
        hasReorder: true
    },
    {
        name: 'diploma-course',
        table: 'dept_diploma_courses',
        fields: {
            required: ['course_name', 'duration', 'eligibility'],
            optional: [],
            file: 'syllabus_pdf'
        },
        hasReorder: true
    },
    {
        name: 'academic-calendar',
        table: 'dept_academic_calendar',
        fields: {
            required: ['academic_year', 'description'],
            optional: [],
            file: 'calendar_pdf'
        },
        hasReorder: false
    },
    {
        name: 'phd-candidates',
        table: 'dept_phd_candidates',
        fields: {
            required: ['student_name', 'guide_name', 'topic', 'registration_date', 'status'],
            optional: []
        },
        hasReorder: true
    },
    {
        name: 'workshops-conferences',
        table: 'dept_workshops_conferences',
        fields: {
            required: ['title', 'type', 'event_date', 'venue', 'description'],
            optional: ['images']
        },
        hasReorder: true
    },
    {
        name: 'student-centric-activities',
        table: 'dept_student_activities',
        fields: {
            required: ['activity_name', 'activity_date', 'description'],
            optional: ['images']
        },
        hasReorder: true
    },
    {
        name: 'extension-activities',
        table: 'dept_extension_activities',
        fields: {
            required: ['activity_name', 'activity_date', 'description', 'impact'],
            optional: ['images']
        },
        hasReorder: true
    },
    {
        name: 'mou-linkages',
        table: 'dept_mou_linkages',
        fields: {
            required: ['organization_name', 'mou_type', 'signing_date', 'validity_period'],
            optional: [],
            file: 'document_pdf'
        },
        hasReorder: true
    },
    {
        name: 'placement-education',
        table: 'dept_placement_data',
        fields: {
            required: ['academic_year', 'total_students', 'placed_count', 'higher_ed_count'],
            optional: []
        },
        hasReorder: false
    },
    {
        name: 'placed-students',
        table: 'dept_placed_students',
        fields: {
            required: ['student_name', 'company_name', 'package', 'year'],
            optional: [],
            file: 'image'
        },
        hasReorder: true
    }
];

// Template for ADD endpoint
function generateAddEndpoint(module) {
    const hasFile = module.fields.file || module.fields.files;
    const allFields = [...module.fields.required, ...(module.fields.optional || [])];

    const fieldExtraction = allFields.map(f => `    const ${f} = formData.get('${f}');`).join('\n');
    const requiredCheck = module.fields.required.map(f => `!${f}`).join(' || ');
    const insertFields = ['dept_id', ...allFields.filter(f => f !== module.fields.file && !module.fields.files?.includes(f))];

    let fileHandling = '';
    if (module.fields.file) {
        fileHandling = `
    // Handle file upload
    const file = formData.get('${module.fields.file}');
    let filePath = null;
    if (file && file.size > 0) {
      const fs = require('fs').promises;
      const path = require('path');
      const uploadDir = path.join(process.cwd(), 'public', 'uploads');
      await fs.mkdir(uploadDir, { recursive: true });
      
      const fileName = \`${module.name.replace(/-/g, '_')}_\${Date.now()}_\${file.name}\`;
      const fullPath = path.join(uploadDir, fileName);
      const buffer = Buffer.from(await file.arrayBuffer());
      await fs.writeFile(fullPath, buffer);
      filePath = \`/uploads/\${fileName}\`;
    }`;
        insertFields.push(module.fields.file + '_path');
    }

    const insertPlaceholders = insertFields.map(() => '?').join(', ');
    const insertValues = insertFields.map(f => f === (module.fields.file + '_path') ? 'filePath' : f).join(', ');

    return `import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function POST(request) {
  let connection;
  
  try {
    const formData = await request.formData();
    const dept_id = formData.get('dept_id');
${fieldExtraction}

    if (!dept_id || ${requiredCheck}) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    connection = await pool.getConnection();
${fileHandling}

    // Get next display_order
    const [orderResult] = await connection.execute(
      'SELECT COALESCE(MAX(display_order), 0) + 1 as next_order FROM ${module.table} WHERE dept_id = ?',
      [dept_id]
    );
    const displayOrder = orderResult[0].next_order;

    await connection.execute(
      \`INSERT INTO ${module.table} (${insertFields.join(', ')}, display_order) VALUES (${insertPlaceholders}, ?)\`,
      [${insertValues}, displayOrder]
    );

    return NextResponse.json({ success: true, message: 'Added successfully' });
  } catch (error) {
    console.error('Error adding:', error);
    return NextResponse.json({ error: 'Failed to add' }, { status: 500 });
  } finally {
    if (connection) connection.release();
  }
}
`;
}

// Template for LIST endpoint
function generateListEndpoint(module) {
    return `import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function GET(request) {
  let connection;
  
  try {
    const { searchParams } = new URL(request.url);
    const dept_id = searchParams.get('dept_id');

    if (!dept_id) {
      return NextResponse.json({ error: 'dept_id is required' }, { status: 400 });
    }

    connection = await pool.getConnection();

    const [rows] = await connection.execute(
      'SELECT * FROM ${module.table} WHERE dept_id = ? ORDER BY display_order ASC',
      [dept_id]
    );

    return NextResponse.json(rows);
  } catch (error) {
    console.error('Error fetching:', error);
    return NextResponse.json({ error: 'Failed to fetch' }, { status: 500 });
  } finally {
    if (connection) connection.release();
  }
}
`;
}

// Template for UPDATE endpoint
function generateUpdateEndpoint(module) {
    const allFields = [...module.fields.required, ...(module.fields.optional || [])];
    const fieldExtraction = allFields.map(f => `    const ${f} = formData.get('${f}');`).join('\n');
    const updateFields = allFields.filter(f => f !== module.fields.file && !module.fields.files?.includes(f));
    const setClause = updateFields.map(f => `${f} = ?`).join(', ');

    return `import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function PUT(request, { params }) {
  let connection;
  
  try {
    const { id } = params;
    const formData = await request.formData();
    const dept_id = formData.get('dept_id');
${fieldExtraction}

    if (!dept_id) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    connection = await pool.getConnection();

    // Verify ownership
    const [existing] = await connection.execute(
      'SELECT * FROM ${module.table} WHERE id = ? AND dept_id = ?',
      [id, dept_id]
    );

    if (existing.length === 0) {
      return NextResponse.json({ error: 'Not found or access denied' }, { status: 404 });
    }

    await connection.execute(
      \`UPDATE ${module.table} SET ${setClause} WHERE id = ? AND dept_id = ?\`,
      [${updateFields.join(', ')}, id, dept_id]
    );

    return NextResponse.json({ success: true, message: 'Updated successfully' });
  } catch (error) {
    console.error('Error updating:', error);
    return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
  } finally {
    if (connection) connection.release();
  }
}
`;
}

// Template for DELETE endpoint
function generateDeleteEndpoint(module) {
    return `import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function DELETE(request, { params }) {
  let connection;
  
  try {
    const { id } = params;
    const { searchParams } = new URL(request.url);
    const dept_id = searchParams.get('dept_id');

    if (!dept_id) {
      return NextResponse.json({ error: 'dept_id is required' }, { status: 400 });
    }

    connection = await pool.getConnection();

    const [result] = await connection.execute(
      'DELETE FROM ${module.table} WHERE id = ? AND dept_id = ?',
      [id, dept_id]
    );

    if (result.affectedRows === 0) {
      return NextResponse.json({ error: 'Not found or access denied' }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: 'Deleted successfully' });
  } catch (error) {
    console.error('Error deleting:', error);
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
  } finally {
    if (connection) connection.release();
  }
}
`;
}

// Template for REORDER endpoint
function generateReorderEndpoint(module) {
    return `import { NextResponse } from 'next/server';
import pool from '@/lib/db';

export async function PUT(request, { params }) {
  let connection;
  
  try {
    const { id } = params;
    const { dept_id, direction } = await request.json();

    if (!dept_id || !direction) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    connection = await pool.getConnection();
    await connection.beginTransaction();

    const [current] = await connection.execute(
      'SELECT * FROM ${module.table} WHERE id = ? AND dept_id = ?',
      [id, dept_id]
    );

    if (current.length === 0) {
      await connection.rollback();
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    const currentOrder = current[0].display_order;
    const operator = direction === 'up' ? '<' : '>';
    const orderDirection = direction === 'up' ? 'DESC' : 'ASC';
    
    const [target] = await connection.execute(
      \`SELECT * FROM ${module.table} 
       WHERE dept_id = ? AND display_order \${operator} ? 
       ORDER BY display_order \${orderDirection} LIMIT 1\`,
      [dept_id, currentOrder]
    );

    if (target.length === 0) {
      await connection.rollback();
      return NextResponse.json({ error: 'Cannot move in that direction' }, { status: 400 });
    }

    const targetOrder = target[0].display_order;

    await connection.execute(
      'UPDATE ${module.table} SET display_order = ? WHERE id = ?',
      [targetOrder, id]
    );

    await connection.execute(
      'UPDATE ${module.table} SET display_order = ? WHERE id = ?',
      [currentOrder, target[0].id]
    );

    await connection.commit();
    return NextResponse.json({ success: true, message: 'Order updated successfully' });
  } catch (error) {
    if (connection) await connection.rollback();
    console.error('Error reordering:', error);
    return NextResponse.json({ error: 'Failed to reorder' }, { status: 500 });
  } finally {
    if (connection) connection.release();
  }
}
`;
}

async function generateAllEndpoints() {
    const baseDir = path.join(process.cwd(), 'src', 'app', 'api', 'department');
    let totalCreated = 0;

    for (const module of modules) {
        const moduleDir = path.join(baseDir, module.name);

        console.log(`\n📁 Creating endpoints for: ${module.name}`);

        // Create ADD endpoint
        const addDir = path.join(moduleDir, 'add');
        await fs.mkdir(addDir, { recursive: true });
        await fs.writeFile(path.join(addDir, 'route.js'), generateAddEndpoint(module));
        console.log(`  ✓ add`);
        totalCreated++;

        // Create LIST endpoint
        const listDir = path.join(moduleDir, 'list');
        await fs.mkdir(listDir, { recursive: true });
        await fs.writeFile(path.join(listDir, 'route.js'), generateListEndpoint(module));
        console.log(`  ✓ list`);
        totalCreated++;

        // Create UPDATE endpoint
        const updateDir = path.join(moduleDir, 'update', '[id]');
        await fs.mkdir(updateDir, { recursive: true });
        await fs.writeFile(path.join(updateDir, 'route.js'), generateUpdateEndpoint(module));
        console.log(`  ✓ update`);
        totalCreated++;

        // Create DELETE endpoint
        const deleteDir = path.join(moduleDir, 'delete', '[id]');
        await fs.mkdir(deleteDir, { recursive: true });
        await fs.writeFile(path.join(deleteDir, 'route.js'), generateDeleteEndpoint(module));
        console.log(`  ✓ delete`);
        totalCreated++;

        // Create REORDER endpoint (if applicable)
        if (module.hasReorder) {
            const reorderDir = path.join(moduleDir, 'reorder', '[id]');
            await fs.mkdir(reorderDir, { recursive: true });
            await fs.writeFile(path.join(reorderDir, 'route.js'), generateReorderEndpoint(module));
            console.log(`  ✓ reorder`);
            totalCreated++;
        }
    }

    console.log(`\n========================================`);
    console.log(`✅ SUCCESS! Created ${totalCreated} API endpoints`);
    console.log(`========================================\n`);
}

console.log('========================================');
console.log('Auto-generating Department API Endpoints');
console.log('========================================');

generateAllEndpoints().catch(console.error);
