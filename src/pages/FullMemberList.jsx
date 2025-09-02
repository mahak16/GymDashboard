import { useEffect, useMemo, useState } from "react";
import Papa from "papaparse";
import { Link } from "react-router-dom";
import { MagnifyingGlassIcon } from "@heroicons/react/24/solid";


const SHEET_ID = "2PACX-1vR7slb8jJpLVI1G2VAu0K-s83C1Ma-h8N_fquXk_qk609VNm8IcBBSri16-2Q4O9obiDEv7diuDYm25";
const GID_MEMBERS = "0";

// The full URL for the CSV data
const csvUrl = `https://docs.google.com/spreadsheets/d/e/${SHEET_ID}/pub?gid=${GID_MEMBERS}&single=true&output=csv`;

export default function FullMembersList() {
  const [members, setMembers] = useState([]);
  const [q, setQ] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch(csvUrl);
        const text = await res.text();
        const rows = text.split("\n").map((r) => r.split(","));

        // Get headers and remove any whitespace
        const headers = rows[0].map((header) => header.trim());
        
        const data = rows.slice(1).map((row) =>
          Object.fromEntries(
            row.map((val, i) => [
              headers[i], 
              val ? val.trim() : ""
            ])
          )
        );

        setMembers(data);
      } catch (err) {
        console.error("Error fetching sheet:", err);
      }
    };
    fetchData();
  }, []);

  const filtered = useMemo(() => {
    const s = q.toLowerCase();
    return members.filter(m =>
      (m.Name && m.Name.toLowerCase().includes(s)) ||
      (m.Email && m.Email.toLowerCase().includes(s)) ||
      (m.Plan && m.Plan.toLowerCase().includes(s)) ||
      (m.Weight && m.Weight.toLowerCase().includes(s)) ||
      (m.Height && m.Height.toLowerCase().includes(s)) ||
      (m.BMI && m.BMI.toLowerCase().includes(s)) ||
      (m.Calories && m.Calories.toLowerCase().includes(s)) ||
      (m.Target && m.Target.toLowerCase().includes(s))
    );
  }, [members, q]);

  return (
    <div className="m-10">
      <div className="rounded-xl border border-gray-200 dark:border-gray-700 shadow-xl bg-white dark:bg-gray-900">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 px-6 py-4 border-b border-gray-200 dark:border-gray-700 rounded-t-xl">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Full Members List
          </h2>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="relative w-full sm:w-80">
              <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search members..."
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <Link
              to="/"
              className="bg-gray-600 dark:bg-blue-500 hover:bg-gray-700 text-white px-3 py-2 rounded-lg transition"
            >
              ← Back to Dashboard
            </Link>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-left">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-800">
                <th className="px-4 py-3 border-b dark:border-gray-700 dark:text-white">ID</th>
                <th className="px-4 py-3 border-b dark:border-gray-700 dark:text-white ">Member</th>
                <th className="px-4 py-3 border-b dark:border-gray-700 dark:text-white">Age</th>
                <th className="px-4 py-3 border-b dark:border-gray-700 dark:text-white">Gender</th>
                <th className="px-4 py-3 border-b dark:border-gray-700 dark:text-white">Plan</th>
                <th className="px-4 py-3 border-b dark:border-gray-700 dark:text-white">Weight</th>
                <th className="px-4 py-3 border-b dark:border-gray-700 dark:text-white">Height</th>
                <th className="px-4 py-3 border-b dark:border-gray-700 dark:text-white">BMI</th>
                <th className="px-4 py-3 border-b dark:border-gray-700 dark:text-white">Calories</th>
                <th className="px-4 py-3 border-b dark:border-gray-700 dark:text-white">Target</th>
                
              </tr>
            </thead>
            <tbody>
              {filtered.map((m) => (
                <tr key={m.id} className="hover:bg-gray-50 dark:hover:bg-gray-800">
                  <td className="px-4 py-3 border-b dark:border-gray-700 dark:text-white">{m.id}</td>
                  <td className="px-4 py-3 border-b dark:border-gray-700">
                    <div className="flex flex-col">
                      <div className="font-semibold text-gray-900 dark:text-white">{m.fullName}</div>
                      <div className="text-sm text-gray-500 dark:text-white">{m.Email}</div>
                    </div>
                  </td>
                  <td className="px-4 py-3 border-b dark:border-gray-700 dark:text-white capitalize">{m.Age}</td>
                  <td className="px-4 py-3 border-b dark:border-gray-700 dark:text-white capitalize">{m.Gender}</td>
                  <td className="px-4 py-3 border-b dark:border-gray-700 dark:text-white">{m.Plan}</td>
                  <td className="px-4 py-3 border-b dark:border-gray-700 dark:text-white">{m.Weight}</td>
                  <td className="px-4 py-3 border-b dark:border-gray-700 dark:text-white">{m.Height}</td>
                  <td className="px-4 py-3 border-b dark:border-gray-700 dark:text-white">{m.BMI}</td>
                  <td className="px-4 py-3 border-b dark:border-gray-700 dark:text-white">{m.Calories}</td>
                  <td className="px-4 py-3 border-b dark:border-gray-700 dark:text-white">{m.Target}</td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td className="px-4 py-6 text-gray-500" colSpan={10}>No results</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}
