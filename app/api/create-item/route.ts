import { NextResponse } from 'next/server';

export async function POST(request: Request) {
      try {
        const body = await request.json();
        const { title, description } = body;

        console.log(`Received form submission: Name - ${title}, Email - ${title}`);

        await fetch('http://localhost:3001/items', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ title, description }),
        });
        return NextResponse.json({ message: 'Form submitted successfully!', submittedData: { description, title } });
      } catch (error) {
        console.error('Error processing form submission:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
      }
    }