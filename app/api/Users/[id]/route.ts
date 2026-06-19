import { NextRequest, NextResponse } from "next/server";
import path from "path";
import { promises as fs } from "fs";
import { User } from "../route";

const filePath = path.join(process.cwd(), "app/api/Users/userData.json");

// Helper function to read users
async function readUsersFile(): Promise<User[]> {
  try {
    const fileContents = await fs.readFile(filePath, "utf-8");
    return JSON.parse(fileContents);
  } catch (error) {
    console.error(error);
    return [];
  }
}

// Helper function to write users
async function writeUsersFile(users: User[]): Promise<void> {
  const jsonString = JSON.stringify(users, null, 2);
  await fs.writeFile(filePath, jsonString, "utf-8");
}

type RouteContext = {
  params: Promise<{ id: string }>;
};

export const GET = async (req: NextRequest, context: RouteContext) => {
  try {
    const { id } = await context.params;
    const userId = parseInt(id, 10);

    if (isNaN(userId)) {
      return NextResponse.json(
        { message: "Invalid User ID format" },
        { status: 400 },
      );
    }

    const currentUsers = await readUsersFile();
    const user = currentUsers.find((u: User) => u.id === userId);

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    return NextResponse.json(user, { status: 200 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to read Data" }, { status: 500 });
  }
};

export const PUT = async (req: NextRequest, context: RouteContext) => {
  try {
    const { id } = await context.params;
    const userId = parseInt(id, 10);

    if (isNaN(userId)) {
      return NextResponse.json(
        { message: "Invalid User ID format" },
        { status: 400 },
      );
    }

    const body = await req.json();
    const { name, email, role, isActive } = body;

    const currentUsers = await readUsersFile();
    const userIndex = currentUsers.findIndex((u: User) => u.id === userId);

    if (userIndex === -1) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    if (email) {
      const emailConflict = currentUsers.some(
        (u: User) =>
          u.email.toLowerCase() === email.toLowerCase() && u.id !== userId,
      );
      if (emailConflict) {
        return NextResponse.json(
          { message: "A user with this email already exists." },
          { status: 400 },
        );
      }
    }

    const updatedUser = {
      ...currentUsers[userIndex],
      name: name ?? currentUsers[userIndex].name,
      email: email ?? currentUsers[userIndex].email,
      role: role ?? currentUsers[userIndex].role,
      isActive: isActive ?? currentUsers[userIndex].isActive,
    };

    currentUsers[userIndex] = updatedUser;
    await writeUsersFile(currentUsers);

    return NextResponse.json(
      { message: "User updated successfully", user: updatedUser },
      { status: 200 },
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to update Data" },
      { status: 500 },
    );
  }
};

export const DELETE = async (req: NextRequest, context: RouteContext) => {
  try {
    const { id } = await context.params;
    const userId = parseInt(id, 10);

    if (isNaN(userId)) {
      return NextResponse.json(
        { message: "Invalid User ID format" },
        { status: 400 },
      );
    }

    const currentUsers = await readUsersFile();
    const userExists = currentUsers.some((u: User) => u.id === userId);

    if (!userExists) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const filteredUsers = currentUsers.filter((u: User) => u.id !== userId);
    await writeUsersFile(filteredUsers);

    return NextResponse.json(
      { message: "User deleted successfully" },
      { status: 200 },
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to delete Data" },
      { status: 500 },
    );
  }
};
