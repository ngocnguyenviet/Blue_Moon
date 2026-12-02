import { response } from "express";
import { sendError } from "../middleware/error-handler.ts";
import type { AuthenticatedHandler } from "../middleware/require-auth.ts";
import {
    getApartments,
    getApartmentDetail,
} from "../services/apartment.services.ts";

export const listApartmentsController: AuthenticatedHandler = async (
    _request,
    response,
) => {
    const result = await getApartments(response.locals.user);

    if (result.kind === "forbidden") {
        return sendError(
            response,
            403,
            "FORBIDDEN",
            "You cannot view apartment.",
        );
    }

    response.json({ data: result.data });
};

export const getApartmentDetailController: AuthenticatedHandler = async (
    request,
    response,
) => {
    const result = await getApartmentDetail(
        response.locals.user,
        request.params.id,
    );

    switch (result.kind) {
        case "forbidden":
            return sendError(
                response,
                403,
                "FORBIDDEN",
                "You cannot view apartment.",
            );
        case "invalid-id":
            return sendError(
                response,
                400,
                "INVALID_APARTMENT_ID",
                "Apartment ID is invalid",
            );

        case "not-found":
            return sendError(
                response,
                404,
                "APARTMENT_NOT_FOUND",
                "Apartment was not found",
            );
        case "ok":
            response.json({ data: result.data });
            return;
    }
};
