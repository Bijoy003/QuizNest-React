import { mockConfig } from "./mockConfig";
import { MESSAGES } from "@/constants";

export class MockApiError extends Error {
    public readonly status: number;

    constructor(message: string, status: number = 500) {
        super(message);
        this.name = "MockApiError";
        this.status = status;
    }
}

export async function mockRequest<T>(operation: () => T | Promise<T>): Promise<T> {
    const delay = Math.floor(Math.random() * (mockConfig.maxDelay - mockConfig.minDelay + 1)) + mockConfig.minDelay;

    await new Promise<void>((resolve) => setTimeout(resolve, delay));

    if (Math.random() < mockConfig.errorRate) {
        throw new MockApiError(MESSAGES.common.somethingWentWrong, 500);
    }

    return operation();
}
