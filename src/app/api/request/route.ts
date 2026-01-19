import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/lib/db/connection';
import { Request } from '@/lib/db/schema';
import { PAGINATION_PAGE_SIZE } from '@/lib/constants/config';

// PUT - Create new request
export async function PUT(req: NextRequest) {
  try {
    await dbConnect();
    
    const body = await req.json();
    const { requestorName, itemRequested } = body;

    // Validation
    if (!requestorName || !itemRequested) {
      return NextResponse.json(
        { message: 'Missing required fields' },
        { status: 400 }
      );
    }

    if (requestorName.length < 3 || requestorName.length > 30) {
      return NextResponse.json(
        { message: 'Requestor name must be between 3-30 characters' },
        { status: 400 }
      );
    }

    if (itemRequested.length < 2 || itemRequested.length > 100) {
      return NextResponse.json(
        { message: 'Item requested must be between 2-100 characters' },
        { status: 400 }
      );
    }

    const newRequest = await Request.create({
      requestorName,
      itemRequested,
      createdDate: new Date(),
      status: 'pending',
    });

    return NextResponse.json(
      { data: newRequest, message: 'Request created successfully' },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error creating request:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// GET - Retrieve requests with pagination and status filter
export async function GET(req: NextRequest) {
  try {
    await dbConnect();

    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get('page') || '1');
    const status = searchParams.get('status');

    // Build query
    const query: any = {};
    if (status) {
      query.status = status;
    }

    // Calculate pagination
    const skip = (page - 1) * PAGINATION_PAGE_SIZE;

    // Fetch requests
    const requests = await Request.find(query)
      .sort({ createdDate: -1 })
      .skip(skip)
      .limit(PAGINATION_PAGE_SIZE)
      .lean();

    // Get total count for pagination
    const totalCount = await Request.countDocuments(query);
    const totalPages = Math.ceil(totalCount / PAGINATION_PAGE_SIZE);

    return NextResponse.json(
      {
        data: requests,
        pagination: {
          currentPage: page,
          totalPages,
          totalCount,
          pageSize: PAGINATION_PAGE_SIZE,
        },
        message: 'Requests retrieved successfully',
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error fetching requests:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PATCH - Update request status
export async function PATCH(req: NextRequest) {
  try {
    await dbConnect();

    const body = await req.json();
    const { id, status } = body;

    // Validation
    if (!id || !status) {
      return NextResponse.json(
        { message: 'Missing required fields: id and status' },
        { status: 400 }
      );
    }

    const validStatuses = ['pending', 'completed', 'approved', 'rejected'];
    if (!validStatuses.includes(status)) {
      return NextResponse.json(
        { message: 'Invalid status value' },
        { status: 400 }
      );
    }

    const updatedRequest = await Request.findByIdAndUpdate(
      id,
      {
        status,
        lastEditedDate: new Date(),
      },
      { new: true, runValidators: true }
    );

    if (!updatedRequest) {
      return NextResponse.json(
        { message: 'Request not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { data: updatedRequest, message: 'Request updated successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error updating request:', error);
    return NextResponse.json(
      { message: 'Internal server error' },
      { status: 500 }
    );
  }
}