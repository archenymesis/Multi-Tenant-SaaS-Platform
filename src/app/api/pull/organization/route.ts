import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url)
        const slug = searchParams.get("slug")

        if (!slug) {
            return NextResponse.json(
                { error: "Slug is required" },
                { status: 400 }
            )
        }

        const organization = await prisma.organization.findUnique({
            where: { slug: slug },
            include: {
                _count: {
                    select: {
                        documents: true,
                        members: true,
                    },
                },
                documents: {
                    take: 5,
                    orderBy: { createdAt: "desc" },
                },
            },
        })

        const analyzedDocs = await prisma.document.count({
            where: { organizationId: organization?.id, aiSummary: { not: null } }
        })

        return NextResponse.json({ organization, analyzedDocs })
    } catch (error: any) {
        console.error("Pull organization documents error: ", error)
        return NextResponse.json(
            { error: error.message || "Failed to pull organization documents" },
            { status: 500 }
        )
    }
}