import { NextRequest, NextResponse } from "next/server";
import path from "path";
import { promises as fs } from "fs";

export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
}

// UserData File Path to read and write it
const filePath = path.join(process.cwd(), "app/api/Users/userData.json");

// Get All THe users
export const GET = async () => {
  try {
    const fileContents = await fs.readFile(filePath, "utf-8");
    return NextResponse.json(JSON.parse(fileContents));
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to read Data" }, { status: 500 });
  }
};

// Add a new User to the userData file
export const POST = async (req: NextRequest) => {
  try {
    const body = await req.json();
    const { name, email, role } = body;
    if (!name || !email || !role) {
      return NextResponse.json(
        { message: "The request must contain name, email, role" },
        { status: 400 },
      );
    }
    let currentUsers = [];
    try {
      const fileContents = await fs.readFile(filePath, "utf-8");
      currentUsers = JSON.parse(fileContents);
    } catch (error) {
      console.error(error);
      // If file doesn't exist or is empty, we start with an empty array
      currentUsers = [];
    }
    const user = {
      id: currentUsers.length + 1,
      name,
      email,
      role,
      isActive: true,
    };

    // Check if user already Exists
    const userExists = currentUsers.some(
      (user: User) => user.email.toLowerCase() === email.toLowerCase(),
    );

    if (userExists) {
      return NextResponse.json(
        { message: "A user with this email already exists." },
        { status: 400 },
      );
    }

    currentUsers.push(user);
    const jsonString = JSON.stringify(currentUsers, null, 2);
    await fs.writeFile(filePath, jsonString, "utf-8");
    return NextResponse.json(
      { message: "User added Successfully" },
      { status: 200 },
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to Write Data" },
      { status: 500 },
    );
  }
};
