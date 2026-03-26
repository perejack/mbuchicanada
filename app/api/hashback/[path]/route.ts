import { NextRequest, NextResponse } from 'next/server';

const HASHBACK_API_URL = 'https://api.hashback.co.ke';

export async function POST(
  request: NextRequest,
  { params }: { params: { path: string } }
) {
  // Enable CORS
  const corsHeaders = {
    'Access-Control-Allow-Credentials': 'true',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,OPTIONS,PATCH,DELETE,POST,PUT',
    'Access-Control-Allow-Headers': 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version',
  };

  const path = params.path;
  
  if (!path) {
    return NextResponse.json({ error: 'Path is required' }, { status: 400, headers: corsHeaders });
  }

  const allowedPaths = ['initiatestk', 'transactionstatus'];
  if (!allowedPaths.includes(path)) {
    return NextResponse.json({ error: 'Invalid path' }, { status: 400, headers: corsHeaders });
  }

  try {
    const body = await request.json();
    
    const response = await fetch(`${HASHBACK_API_URL}/${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();
    return NextResponse.json(data, { status: response.status, headers: corsHeaders });
  } catch (error) {
    console.error('Hashback proxy error:', error);
    return NextResponse.json({ error: 'Failed to proxy request' }, { status: 500, headers: corsHeaders });
  }
}

export async function OPTIONS(request: NextRequest) {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Credentials': 'true',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET,OPTIONS,PATCH,DELETE,POST,PUT',
      'Access-Control-Allow-Headers': 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version',
    },
  });
}
