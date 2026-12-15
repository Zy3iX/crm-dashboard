import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { Client } from "@/models/client";
import {
  ListedClientsByYearType,
  IListedClientsByMonth,
} from "@/types/listedClientsByYear";
import { ClientsPerMonthsListType } from "@/types/ClientsPerMonthsListType";
import { verifySession } from "@/lib/dal";
import { hasPermission } from "@/lib/permissions";

export async function GET() {
  const session = await verifySession();

  if (!session) {
    return NextResponse.json(
      { success: false, error: "Unauthorized." },
      { status: 401 },
    );
  }
  try {
    await dbConnect();

    const pastYearDate = new Date();
    pastYearDate.setFullYear(pastYearDate.getFullYear() - 1);

    const [
      totalClients,
      listedClientsByYear,
      qualifiedLeads,
      customers,
      statusRows,
      recentRows,
    ] = await Promise.all([
      Client.countDocuments(),
      Client.aggregate([
        {
          $match: { createdAt: { $gte: pastYearDate } },
        },
        {
          $group: {
            _id: {
              $dateToString: {
                format: "%Y-%m",
                date: "$createdAt",
              },
            },
            clientCount: { $sum: 1 },
          },
        },
        {
          $sort: { _id: 1 },
        },
      ]),
      Client.countDocuments({
        status: { $in: ["New", "Contacted", "Qualified"] },
      }),
      Client.countDocuments({ status: "Customer" }),
      Client.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
      Client.find()
        .sort({ createdAt: -1 })
        .limit(6)
        .select("firstName lastName phone status createdAt")
        .lean(),
    ]);

    const buildFullMonthsList = (
      listedClientsByYear: ListedClientsByYearType,
    ): ClientsPerMonthsListType => {
      const clientsPerMonthsList = Array.from({ length: 12 }, (month, i) => {
        const d = new Date(
          Date.UTC(
            new Date().getUTCFullYear(),
            new Date().getUTCMonth() - 11 + i,
            1,
          ),
        );
        return {
          key: `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`,
          year: d.getUTCFullYear(),
          monthName: d.toLocaleString("en-US", {
            month: "long",
          }),
          clientCount: 0,
        };
      });

      listedClientsByYear.forEach(
        (listedClientsByMonth: IListedClientsByMonth) => {
          const month = clientsPerMonthsList.find((m) => {
            return m.key === listedClientsByMonth._id;
          });
          if (month) month.clientCount = listedClientsByMonth.clientCount;
        },
      );

      return clientsPerMonthsList;
    };

    const statusCounts = Object.fromEntries(
      statusRows.map(({ _id, count }) => [_id, count]),
    );

    const recentClients = recentRows.map((client) => ({
      ...client,
      _id: client._id.toString(),
    }));

    return NextResponse.json(
      {
        success: true,
        totalClients,
        buildedFullMonthsList: buildFullMonthsList(listedClientsByYear),
        qualifiedLeads,
        customers,
        statusCounts,
        recentClients,
      },
      { status: 200 },
    );
  } catch (e: unknown) {
    console.error(e);
    return NextResponse.json(
      { success: false, error: "Internal server error." },
      { status: 500 },
    );
  }
}
