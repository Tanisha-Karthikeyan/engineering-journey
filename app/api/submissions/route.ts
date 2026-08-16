import { NextResponse } from "next/server";
import { submissionService } from "@/lib/services";
import type { ExtensionSubmissionPayload } from "@/lib/types";

export async function POST(request: Request) {
  try {
    let body: Partial<ExtensionSubmissionPayload>;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { success: false, error: "Invalid JSON body" },
        { status: 400 },
      );
    }

    if (typeof body !== "object" || body === null) {
      return NextResponse.json(
        { success: false, error: "Request body must be an object" },
        { status: 400 },
      );
    }

    const errors: string[] = [];

    if (typeof body.id !== "string" || !body.id.trim()) {
      errors.push("Field 'id' must be a non-empty string");
    }

    if (typeof body.title !== "string" || !body.title.trim()) {
      errors.push("Field 'title' must be a non-empty string");
    }

    if (typeof body.platform !== "string" || !body.platform.trim()) {
      errors.push("Field 'platform' must be a non-empty string");
    }

    if (typeof body.url !== "string" || !body.url.trim()) {
      errors.push("Field 'url' must be a non-empty string");
    }

    if (
      typeof body.status !== "string" ||
      !["accepted", "rejected", "pending"].includes(body.status)
    ) {
      errors.push(
        "Field 'status' must be one of: 'accepted', 'rejected', 'pending'",
      );
    }

    if (body.language !== undefined && typeof body.language !== "string") {
      errors.push("Field 'language', if provided, must be a string");
    }

    if (body.sourceCode !== undefined && typeof body.sourceCode !== "string") {
      errors.push("Field 'sourceCode', if provided, must be a string");
    }

    if (
      typeof body.detectedAt !== "number" ||
      isNaN(body.detectedAt) ||
      body.detectedAt <= 0
    ) {
      errors.push(
        "Field 'detectedAt' must be a valid positive epoch timestamp number",
      );
    }

    if (errors.length > 0) {
      return NextResponse.json(
        { success: false, error: "Validation failed", details: errors },
        { status: 400 },
      );
    }

    const payload: ExtensionSubmissionPayload = {
      id: body.id as string,
      title: body.title as string,
      platform: body.platform as string,
      url: body.url as string,
      status: body.status as "accepted" | "rejected" | "pending",
      language: body.language,
      sourceCode: body.sourceCode,
      detectedAt: body.detectedAt as number,
    };

    const { submission, isDuplicate } =
      await submissionService.createSubmission(payload);

    if (isDuplicate) {
      return NextResponse.json(
        {
          success: true,
          data: submission,
          isDuplicate: true,
          message: "Submission already exists",
        },
        { status: 200 },
      );
    }

    return NextResponse.json(
      {
        success: true,
        data: submission,
        isDuplicate: false,
      },
      { status: 201 },
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: "Internal Server Error",
        details: (error as Error).message,
      },
      { status: 500 },
    );
  }
}
