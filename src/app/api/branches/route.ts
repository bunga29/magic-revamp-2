
import { NextResponse } from 'next/server';
import { pool } from '@/lib/db';
import { RowDataPacket, ResultSetHeader } from 'mysql2';

export async function GET() {
  try {
    const [rows] = await pool.query<RowDataPacket[]>('SELECT company_id, branch_code, name, address, phone FROM mst_branch ORDER BY company_id, branch_code LIMIT 100');
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: 'Database error', details: String(error) }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body.company_id || !body.branch_code || !body.name) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const [result] = await pool.execute<ResultSetHeader>(
      'INSERT INTO mst_branch (company_id, branch_code, name, address, phone) VALUES (?, ?, ?, ?, ?)',
      [body.company_id, body.branch_code, body.name, body.address || null, body.phone || null]
    );

    return NextResponse.json({ success: true, id: body.branch_code });
  } catch (error) {
    return NextResponse.json({ error: 'Create failed', details: String(error) }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    if (!body.company_id || !body.branch_code || !body.name) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const [result] = await pool.execute<ResultSetHeader>(
      'UPDATE mst_branch SET name = ?, address = ?, phone = ? WHERE company_id = ? AND branch_code = ?',
      [body.name, body.address || null, body.phone || null, body.company_id, body.branch_code]
    );

    if (result.affectedRows === 0) {
        return NextResponse.json({ error: 'Branch not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true, id: body.branch_code });
  } catch (error) {
    return NextResponse.json({ error: 'Update failed', details: String(error) }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const company_id = searchParams.get('company_id');
    const branch_code = searchParams.get('branch_code');

    if (!company_id || !branch_code) {
      return NextResponse.json({ error: 'Missing PK (company_id, branch_code)' }, { status: 400 });
    }

    const [result] = await pool.execute<ResultSetHeader>(
      'DELETE FROM mst_branch WHERE company_id = ? AND branch_code = ?',
      [company_id, branch_code]
    );

    if (result.affectedRows === 0) {
        return NextResponse.json({ error: 'Branch not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Delete failed', details: String(error) }, { status: 500 });
  }
}
