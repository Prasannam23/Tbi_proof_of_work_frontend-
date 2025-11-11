"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { fetchAllIncubatedStartups } from "@/store/Action/incubationAction";

const IncubatedStartupsTable = () => {
  const dispatch = useDispatch();
  const { incubatedStartups, fetchStartupsLoading, pagination } = useSelector((state) => state.IncubationReducer);
  
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    dispatch(fetchAllIncubatedStartups(itemsPerPage, currentPage, searchTerm));
  }, [dispatch, currentPage, searchTerm]);

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to first page on search
  };

  return (
    <div className="space-y-4 p-6 bg-white shadow-md rounded-lg">
      {/* Search Bar */}
      <div className="flex justify-between">
        <Input 
          placeholder="Search startups..." 
          value={searchTerm} 
          onChange={handleSearch} 
          className="w-72"
        />
      </div>

      {/* Table */}
      <div className="rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Logo</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Created At</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {fetchStartupsLoading ? (
              <TableRow>
                <TableCell colSpan="4" className="text-center py-5">
                  <Loader2 className="animate-spin mx-auto" />
                </TableCell>
              </TableRow>
            ) : incubatedStartups.length > 0 ? (
              incubatedStartups.map((startup) => (
                <TableRow key={startup.id}>
                  <TableCell>
                    <img src={startup.startupLogo} alt="Logo" className="h-10 w-10 rounded-full" />
                  </TableCell>
                  <TableCell>{startup.startupName}</TableCell>
                  <TableCell>{startup.status}</TableCell>
                  <TableCell>{new Date(startup.createdAt).toLocaleDateString()}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan="4" className="text-center py-5">
                  No startups found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex justify-between items-center">
        <Button 
          disabled={currentPage === 1} 
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
        >
          Previous
        </Button>
        <span>Page {currentPage} of {Math.ceil(pagination.totalItems / itemsPerPage)}</span>
        <Button 
          disabled={currentPage * itemsPerPage >= pagination.totalItems} 
          onClick={() => setCurrentPage((prev) => prev + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
};

export default IncubatedStartupsTable;
