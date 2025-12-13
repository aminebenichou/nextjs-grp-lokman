import { NextResponse } from 'next/server';

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
    try {
        const itemId = params.id

        console.log(`Received update request: ID - ${itemId}`);

        await fetch(`http://localhost:3001/items/${itemId}`, {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        return NextResponse.json({ message: 'Item deleted successfully!'});
    } catch (error) {
        console.error('Error updating item:', error);
        return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }

}