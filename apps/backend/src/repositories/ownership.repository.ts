import { prisma } from "../db.ts";
import { Prisma } from "../generated/prisma/client.ts";

type InitialOwnershipInput = {
    apartmentId: bigint;
    homeownerAccountId: bigint;
    createdByAccountId: bigint;
    reason: string;
};

export function createInitialOwnership(input: InitialOwnershipInput) {
    return prisma.$transaction(
        async (tx) => {
            // Serialize initial assignments for this apartment before checking its history.
            const apartments = await tx.$queryRaw<{ apartment_id: bigint }[]>`
                SELECT apartment_id
                FROM blue_moon.apartment
                WHERE apartment_id = ${input.apartmentId}
                FOR UPDATE
            `;

            if (apartments.length === 0) {
                return { kind: "apartment-not-found" } as const;
            }

            const existing = await tx.ownership_assignment.findFirst({
                where: { apartment_id: input.apartmentId },
                select: { assignment_id: true },
            });

            if (existing) {
                return { kind: "already-assigned" } as const;
            }

            const homeowner = await tx.user_account.findFirst({
                where: {
                    account_id: input.homeownerAccountId,
                    status: "ACTIVE",
                    role: { role_code: "HOMEOWNER" },
                },
                select: { account_id: true },
            });

            if (!homeowner) {
                return { kind: "invalid-homeowner" } as const;
            }

            const assignment = await tx.ownership_assignment.create({
                data: {
                    apartment_id: input.apartmentId,
                    homeowner_account_id: homeowner.account_id,
                    created_by_account_id: input.createdByAccountId,
                    effective_from: new Date(),
                    effective_until: null,
                    assignment_reason: input.reason,
                },
            });

            return { kind: "created", assignment } as const;
        },
        {
            isolationLevel: Prisma.TransactionIsolationLevel.ReadCommitted,
        },
    );
}
