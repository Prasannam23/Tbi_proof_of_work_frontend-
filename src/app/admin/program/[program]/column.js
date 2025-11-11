import React from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { ArrowUpDown } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export const newRegColumns = [
   {
       id: 'select',
       header: ({ table }) => (
           <Checkbox
               checked={
                   table.getIsAllPageRowsSelected() ||
                   (table.getIsSomePageRowsSelected() && 'indeterminate')
               }
               onCheckedChange={value => table.toggleAllPageRowsSelected(!!value)}
               aria-label="Select all"
           />
       ),
       cell: ({ row }) => (
           <Checkbox
               checked={row.getIsSelected()}
               onCheckedChange={value => row.toggleSelected(!!value)}
               aria-label="Select row"
           />
       ),
       enableSorting: false,
       enableHiding: false,
   },
  {
    accessorKey: 'id',
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        className="p-0 pb-2 text-left text-lg font-bold text-[#1b1b1b] hover:bg-white"
      >
        Startup ID
        <ArrowUpDown className="ml-3 h-4 w-4 text-[#696969]" />
      </Button>
    ),
    cell: ({ row }) => (
      <div className="text-lg capitalize">{row.getValue('id') || 'na'}</div>
    ),
  },
  {
    accessorKey: 'startupName',
    header: ({ column }) => (
      <Button
        variant="ghost"
        onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        className="p-0 pb-2 text-left text-lg font-bold text-[#1b1b1b] hover:bg-white"
      >
        Startup Name
        <ArrowUpDown className="ml-3 h-4 w-4 text-[#696969]" />
      </Button>
    ),
    cell: ({ row }) => (
      <div className="flex items-center  gap-2">
        <img
          src={row?.original?.startupLogo}
          alt="Startup Logo"
          className="h-[40px] w-[40px] rounded-lg"
        />
        <div className="text-lg capitalize">
          {row.getValue('startupName') || 'na'}
        </div>
      </div>
    ),
  },
  {
    accessorKey: 'applicantName',
    header: ({ column }) => (
      <Button
        variant="ghost"
        className="p-0 pb-2 text-left text-lg font-bold text-[#1b1b1b] hover:bg-white"
      >
        ApplicantName
      </Button>
    ),
    cell: ({ row }) => {
      const name = row.getValue('applicantName');
      return <div className="font-serif capitalize">{name || 'N/A'}</div>;
    },
  },

  {
    accessorKey: 'conceptNote',
    header: ({ column }) => (
      <Button
        variant="ghost"
        className="p-0 pb-2 text-left text-lg font-bold text-[#1b1b1b] hover:bg-white"
      >
        ConceptNote
      </Button>
    ),
    cell: ({ row }) => <a target='__blank' className='text-blue-600 underline' href={row.getValue('conceptNote')}>Download Concept Note</a>,
  },
  {
    accessorKey: 'id',
    header: ({ column }) => (
      <Button
        variant="ghost"
        className="p-0 pb-2 text-lg font-bold text-[#1b1b1b] hover:bg-white"
      >
        Action
      </Button>
    ),
    cell: ({ row }) => {
      const id = row.getValue('id');
      const status = row.original.status; // Assuming 'status' is a field in your data
      return (
        <Link
          href={`/admin/startup/${id}-${status || 'default-status'}`}
          className="mt-5 rounded-md bg-[#1E3A8A] px-4 py-2 text-white"
        >
          View Details
        </Link>
      );
    },
  },
];
