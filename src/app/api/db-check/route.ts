
import { NextResponse } from "next/server";
import { MongoClient } from "mongodb";

export const dynamic = "force-dynamic";

const globalForMongo = globalThis as typeof globalThis & {
    mongoClient?: MongoClient;
};

export async function GET() {
    try {
        const uri = process.env.MONGODB_URI;

        if (!uri) {
            throw new Error("MONGODB_URI is missing");
        }

        const client =
            globalForMongo.mongoClient ??
            new MongoClient(uri, {
                serverSelectionTimeoutMS: 10000,
            });

        globalForMongo.mongoClient = client;

        await client.db("admin").command({ ping: 1 });

        return NextResponse.json({
            success: true,
            message: "MongoDB connection successful!",
        });
    } catch (error) {
        return NextResponse.json(
            {
                success: false,
                message:
                    error instanceof Error
                        ? error.message
                        : "Unknown database error",
            },
            { status: 500 }
        );
    }
}
