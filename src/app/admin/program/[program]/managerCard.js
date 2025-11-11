import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { User as SingleUser } from 'lucide-react';
import {
  MapPin,
  Phone,
  Mail,
  Building,
  User,
  Image as ImageIcon,
} from 'lucide-react';

export const ManagerSection = ({ title, managers }) => {
  const ManagerCard = ({ manager }) => {
    if (!manager) return null;

    const handleManagerClick = () => {
      router.push(`/admin/createManager/editManager/${manager.id}`);
    };

    return (
      <Card
        className="cursor-pointer bg-white transition-all duration-300 hover:scale-105 hover:bg-gray-50 hover:shadow-lg"
        onClick={handleManagerClick}
      >
        <CardContent className="p-4">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#1E3A84]/10">
                <SingleUser className="h-6 w-6 text-[#1E3A84]" />
              </div>
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="truncate text-lg font-semibold text-gray-900">
                {manager.firstName && manager.lastName
                  ? `${manager.firstName} ${manager.lastName}`
                  : 'Name not available'}
              </h3>
              <div className="mt-2 space-y-2">
                {manager.email && (
                  <div className="flex items-center text-sm text-gray-500">
                    <Mail className="mr-2 h-4 w-4" />
                    <span className="truncate">{manager.email}</span>
                  </div>
                )}
                {manager.phone && (
                  <div className="flex items-center text-sm text-gray-500">
                    <Phone className="mr-2 h-4 w-4" />
                    <span>{manager.phone}</span>
                  </div>
                )}
                {manager.address && (
                  <div className="flex items-center text-sm text-gray-500">
                    <MapPin className="mr-2 h-4 w-4" />
                    <span className="truncate">{manager.address}</span>
                  </div>
                )}
                {manager.Country && (
                  <div className="flex items-center text-sm text-gray-500">
                    <Building className="mr-2 h-4 w-4" />
                    <span>{manager.Country}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };
  return (
    <div className="space-y-4">
      <h2 className="flex items-center text-xl font-bold text-gray-900">
        <User className="mr-2 h-6 w-6 text-[#1E3A84]" />
        {title}
      </h2>

      {!Array.isArray(managers) || managers.length === 0 ? (
        <Card className="bg-gray-50">
          <CardContent className="flex flex-col items-center justify-center p-8 text-center">
            <User className="mb-3 h-12 w-12 text-gray-400" />
            <h3 className="mb-1 text-lg font-medium text-gray-900">
              No Managers Found
            </h3>
            <p className="text-gray-500">
              No managers have been assigned to this program yet.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {managers.map(manager => (
            <ManagerCard key={manager?.id || Math.random()} manager={manager} />
          ))}
        </div>
      )}
    </div>
  );
};
