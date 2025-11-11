import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Check, Search } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { allocateOfficeSpace } from "@/store/Action/incubationAction";

const AssignModal = ({ id, trigger }) => {
  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [selectedStartup, setSelectedStartup] = useState(null);

  const { unallocatedStartups } = useSelector((state) => state.IncubationReducer);
  const dispatch = useDispatch();

  const handleAssign = () => {
    if (selectedStartup) {
      dispatch(allocateOfficeSpace(id, selectedStartup.id));
      setOpen(false);
      setSelectedStartup(null);
      setInputValue("");
    }
  };

  const StartupItem = ({ startup, selected, onClick }) => (
    <div
      onClick={onClick}
      className="flex items-center gap-3 px-2 py-3 rounded-md cursor-pointer hover:bg-slate-100"
    >
      <img
        src={startup.startupLogo}
        alt={startup.startupName}
        className="object-cover w-8 h-8 rounded-full"
      />
      <div className="flex flex-col flex-1">
        <span className="font-medium">{startup.startupName}</span>
        <span className="text-sm text-gray-500">
          {startup.industry} • {startup.location}
        </span>
      </div>
      {selected && <Check className="w-4 h-4 text-blue-600 shrink-0" />}
    </div>
  );

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{trigger}</DialogTrigger>
      <DialogContent className="bg-white sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Assign Space to Startup</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          {selectedStartup && (
            <div className="p-2 border rounded-lg bg-slate-50">
              <StartupItem
                startup={selectedStartup}
                selected={true}
                onClick={() => {
                  setSelectedStartup(null);
                  setInputValue("");
                }}
              />
            </div>
          )}

          <div className="relative">
            <Search className="absolute w-4 h-4 text-gray-400 left-3 top-3" />
            <input
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Search startup..."
              className="w-full py-2 pr-4 border rounded-md pl-9 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <ScrollArea className="h-fit max-h-[300px] border rounded-md">
            <div className="p-2">
              {(unallocatedStartups || [])
                .filter(
                  (startup) =>
                    startup.startupName
                      .toLowerCase()
                      .includes(inputValue.toLowerCase()) &&
                    startup.id !== selectedStartup?.id
                )
                .map((startup) => (
                  <StartupItem
                    key={startup.id}
                    startup={startup}
                    selected={false}
                    onClick={() => {
                      setSelectedStartup(startup);
                      setInputValue("");
                    }}
                  />
                ))}
            </div>
          </ScrollArea>

          <Button
            onClick={handleAssign}
            disabled={!selectedStartup}
            className="w-full bg-[#3b4db4] text-white"
          >
            Confirm Assignment
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AssignModal;
