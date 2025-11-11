'use client';

import {
  Sheet,
  SheetTrigger,
  SheetContent,
} from '@/components/ui/sheet';
import { SidebarItem } from './mobilesidbarmenu';
import { AdditionSidebarItem } from './mobileScreenaddionalLink';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import { useSelector } from 'react-redux';

export function SheetDemo({ darkMode }) {
  // For dynamic program links
  const { programs = [] } = useSelector(state => state.ProgramReducer);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          className={
            `ml-4 text-3xl mt-6 rounded-lg p-2 transition
            ${darkMode
              ? ' text-gray-100 hover:bg-gray-700'
              : ' text-gray-900 hover:bg-gray-200'}`
          }
        >
          <Menu />
        </button>
      </SheetTrigger>
      <SheetContent
        side="left"
        className={
          `w-[300px] p-0 border-none
          ${darkMode
            ? 'bg-gray-900 text-gray-100'
            : 'bg-[#FDFDFD] text-gray-900'}`
        }
      >
        <div className="no-scrollbar mx-[1%] flex h-full flex-col items-start justify-start overflow-x-hidden">
          {/* Logo section */}
          <div className="mt-[50px] flex w-full flex-row items-center justify-center">
            <img src="/kiet.svg" className="mr-3 h-[57px]" />
            <img src="/tbi.svg" className="h-[57px]" />
          </div>
          {/* Divider */}
          <div className="mt-[20px] flex w-full justify-center">
            <hr className={`h-[2.3px] w-[200px] ${darkMode ? 'bg-gray-700' : 'bg-[#EAECF0]'}`} />
          </div>
          {/* Sidebar items */}
          <div className="mt-[13px] w-full">
            <SidebarItem
              imgSrc="/projects1.svg"
              hoverImgSrc="/projects.svg"
              label="Dashboard"
              link="/admin/dashboard"
              darkMode={darkMode}
            />
          </div>
          <div className="mt-[13px] w-full">
            <SidebarItem
              imgSrc="/projects1.svg"
              hoverImgSrc="/projects.svg"
              label="Chat Dashboard"
              link="/admin/chatDashboard"
              darkMode={darkMode}
            />
          </div>
          {/* Incubation */}
          <div className="mt-[10px] w-full">
            <SidebarItem
              imgSrc="/projects1.svg"
              hoverImgSrc="/projects.svg"
              label="Incubation"
              link="/admin/incubation"
              darkMode={darkMode}
            />
            <div className="flex flex-col justify-center w-full">
              <AdditionSidebarItem imgSrc="/inactive.svg" hoverImgSrc="/projects.svg" label="Facilites Requested" link="/admin/incubation/facilities" darkMode={darkMode} />
              <AdditionSidebarItem imgSrc="/inactive.svg" hoverImgSrc="/projects.svg" label="Office Space" link="/admin/incubation/space" darkMode={darkMode} />
              <AdditionSidebarItem imgSrc="/inactive.svg" hoverImgSrc="/projects.svg" label="Startup-Facilities" link="/admin/incubation/startup-facilites" darkMode={darkMode} />
              {/* Uncomment below if you want more sub-links:
              <AdditionSidebarItem imgSrc="/inactive.svg" hoverImgSrc="/projects.svg" label="Infrastructure" link="/admin/incubation/infrastructure" darkMode={darkMode} />
              <AdditionSidebarItem imgSrc="/inactive.svg" hoverImgSrc="/projects.svg" label="Reports" link="/admin/incubation/reports" darkMode={darkMode} />
              <AdditionSidebarItem imgSrc="/inactive.svg" hoverImgSrc="/projects.svg" label="Manage Profiles" link="/admin/incubation/manage-profiles" darkMode={darkMode} />
              */}
            </div>
          </div>
          {/* Program */}
          <div className="mt-[10px] w-full">
            <SidebarItem imgSrc="/projects1.svg" hoverImgSrc="/projects.svg" label="Program" link="/admin/program" darkMode={darkMode} />
            <div className="flex flex-col justify-center w-full">
              {/* Dynamic program sub-links */}
              {programs.map((program, idx) => (
                <AdditionSidebarItem
                  key={program.id || idx}
                  imgSrc="/inactive.svg"
                  hoverImgSrc="/projects.svg"
                  label={program.schemeName}
                  link={`/admin/program/${program.id}`}
                  darkMode={darkMode}
                />
              ))}
              {/* Uncomment below for static sub-links if needed:
              <AdditionSidebarItem imgSrc="/inactive.svg" hoverImgSrc="/projects.svg" label="Review Startups" link="/admin/program/review-startups" darkMode={darkMode} />
              <AdditionSidebarItem imgSrc="/inactive.svg" hoverImgSrc="/projects.svg" label="Panel Members" link="/admin/program/panel" darkMode={darkMode} />
              <AdditionSidebarItem imgSrc="/inactive.svg" hoverImgSrc="/projects.svg" label="Evaluation Question" link="/evaluation-questions" darkMode={darkMode} />
              <AdditionSidebarItem imgSrc="/inactive.svg" hoverImgSrc="/projects.svg" label="Manage Notifications" link="/manage-notifications" darkMode={darkMode} />
              */}
            </div>
          </div>
          {/* Investment */}
          {/* Uncomment the block below if you want Investment section */}
          {/* 
          <div className="mt-[10px] w-full">
            <SidebarItem imgSrc="/projects1.svg" hoverImgSrc="/projects.svg" label="Investment" link="/admin" darkMode={darkMode} />
            <div className="flex flex-col justify-center w-full">
              <AdditionSidebarItem imgSrc="/inactive.svg" hoverImgSrc="/projects.svg" label="Startup Profiles" link="/startup-profiles" darkMode={darkMode} />
              <AdditionSidebarItem imgSrc="/inactive.svg" hoverImgSrc="/projects.svg" label="Funding Records" link="/funding-records" darkMode={darkMode} />
              <AdditionSidebarItem imgSrc="/inactive.svg" hoverImgSrc="/projects.svg" label="Investment Records" link="/investment-records" darkMode={darkMode} />
              <AdditionSidebarItem imgSrc="/inactive.svg" hoverImgSrc="/projects.svg" label="Generate Reports" link="/generate-reports" darkMode={darkMode} />
            </div>
          </div>
          */}
          {/* Divider */}
          <div className="mt-[30px] flex w-full justify-center">
            <hr className={`h-[2.3px] w-[200px] ${darkMode ? 'bg-gray-700' : 'bg-[#EAECF0]'}`} />
          </div>
          {/* Quick Links */}
          <div className={`ml-[20%] mt-[20px] text-xl font-bold drop-shadow-md ${darkMode ? 'text-gray-400' : 'text-[#92929D]'}`}>
            Quick link
          </div>
          <div className={`flex w-full flex-col justify-start pt-[20px] ${darkMode ? 'text-gray-200' : 'text-[#0A1629]'}`}>
            <AdditionSidebarItem imgSrc="/inactive.svg" hoverImgSrc="/projects.svg" label="Add Program" link="/admin/createProgram" darkMode={darkMode} />
            <AdditionSidebarItem imgSrc="/inactive.svg" hoverImgSrc="/projects.svg" label="Add Manager" link="/admin/createManager" darkMode={darkMode} />
            <AdditionSidebarItem imgSrc="/inactive.svg" hoverImgSrc="/projects.svg" label="Manage Events" link="/admin/createEvent" darkMode={darkMode} />
            <AdditionSidebarItem imgSrc="/inactive.svg" hoverImgSrc="/projects.svg" label="Manage Mentors" link="/admin/mentor" darkMode={darkMode} />
            <SidebarItem imgSrc="/inactive.svg" hoverImgSrc="/projects.svg" label="Manage Website" link="/admin/manage-website" darkMode={darkMode} />
            <AdditionSidebarItem imgSrc="/inactive.svg" hoverImgSrc="/projects.svg" label="Prototyping Equipments" link="/admin/manage-website/prototyping-equipments" darkMode={darkMode} />
            <AdditionSidebarItem imgSrc="/inactive.svg" hoverImgSrc="/projects.svg" label="Incubator Team" link="/admin/manage-website/incubator-team" darkMode={darkMode} />
            <AdditionSidebarItem imgSrc="/inactive.svg" hoverImgSrc="/projects.svg" label="Seed Committee" link="/admin/manage-website/seed-committee" darkMode={darkMode} />
            <AdditionSidebarItem imgSrc="/inactive.svg" hoverImgSrc="/projects.svg" label="TBI Partners" link="/admin/manage-website/partners" darkMode={darkMode} />
            <AdditionSidebarItem imgSrc="/inactive.svg" hoverImgSrc="/projects.svg" label="Best Startups" link="/admin/manage-website/top-startups" darkMode={darkMode} />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
