import { NextResponse } from 'next/server';

export async function PATCH(request: Request) {
    try {
        const body = await request.json();
        const { id, isChecked } = body;

        console.log(`Received update request: ID - ${id}, isChecked - ${isChecked}`);

        await fetch(`http://localhost:3001/items/${id}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ isChecked }),
        });
        return NextResponse.json({ message: 'Item updated successfully!', updatedData: { id, isChecked } });
    } catch (error) {
        console.error('Error updating item:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }

}