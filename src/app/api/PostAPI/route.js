import axios from 'axios';
import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const apiKey = process.env.API_KEY;  // Your secret API key from env variables

    // Data from client (optional, here we just hardcode { test: true })
    const body = await request.json();

    const response = await axios.post(
      'https://apiv2.unitededucation.com.tr/api/Auth/register',
      body, 
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`, // or whatever header the API requires
          'Content-Type': 'application/json',
        },
      }
    );

    return NextResponse.json(response.data);
  } catch (error) {
    console.error('API call error:', error);

    return NextResponse.json(
      { error: error.message || 'Unknown error' },
      { status: error.response?.status || 500 }
    );
  }
}