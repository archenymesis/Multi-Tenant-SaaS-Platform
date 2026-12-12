"use server"

import { Prisma } from "@prisma/client";

const organizationWithDocumentsAndCounts = {
    include: {
        documents: true,
        _count: {
            select: {
                members: true,
                documents: true
            }
        }
    }
} satisfies Prisma.OrganizationDefaultArgs;

export type OrgWithDocs = Prisma.OrganizationGetPayload<typeof organizationWithDocumentsAndCounts>

const membershipUniqueOnly = {
    where: {
        organizationId: '...',
        user: { clerkId: '...' },
    },
} satisfies Prisma.OrganizationMemberFindFirstArgs;

export type MembershipRow = NonNullable<typeof membershipUniqueOnly>;