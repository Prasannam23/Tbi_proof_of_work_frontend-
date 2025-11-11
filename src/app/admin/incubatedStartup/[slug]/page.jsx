// StartupDetails.js
"use client"
import { useEffect, useState } from 'react';
import { OverlayScrollbarsComponent } from 'overlayscrollbars-react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchIncubatedStartups } from '@/store/Action/incubationAction';
import {
  Building2, Users, User, Warehouse,
  Clock, FileText, Download, ChevronRight,
  Mail, Phone, GraduationCap, Briefcase
} from 'lucide-react';
import Equipment from './equipmentComponet';
import Spinner from '@/components/component/spinner';
import RequestDocModal from '@/modals/RequestDoc';
import NavigationButtons from '@/components/buttons/navigationButton';
import OfficeSpaceAssignModal from '@/components/modals/OfficeSpaceAssignModal';

// Components
const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="bg-white rounded-xl p-6 border border-gray-100">
    <div className="flex items-center gap-4">
      <div className={`p-3 bg-${color}-50 rounded-lg`}>
        <Icon className={`w-6 h-6 text-${color}-600`} />
      </div>
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="text-2xl font-semibold text-gray-900">{value}</p>
      </div>
    </div>
  </div>
);

const DocumentLink = ({ href, label }) => (
  href ? (
    <a
      href={href}
      target="_blank"
      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-gray-200 text-blue-600 hover:bg-blue-50 hover:border-blue-100 transition-colors duration-200"
    >
      <Download className="w-4 h-4" />
      <span className="font-medium">Download {label}</span>
    </a>
  ) : (
    <div className="text-gray-400 flex items-center gap-2">
      <FileText className="w-4 h-4" />
      <span>No {label.toLowerCase()} available</span>
    </div>
  )
);

const FounderDetail = ({ label, value, icon: Icon }) => (
  <div>
    <label className="text-sm font-medium text-gray-500 flex items-center gap-2 mb-1">
      <Icon className="w-4 h-4" />
      {label}
    </label>
    <p className="text-lg text-gray-900">{value || 'Not provided'}</p>
  </div>
);

function StartupDetails({ params }) {
  const [startupData, setStartupData] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [pendingRequests, setPendingRequest] = useState([]);
  const [pendingOfficeRequests, setPendingOfficeRequests] = useState([]);
  const [previousRequests, setpreviousRequests] = useState([]);

  const dispatch = useDispatch();
  const { loading, incubatedStartup } = useSelector((state) => state.IncubationReducer);

  useEffect(() => {
    dispatch(fetchIncubatedStartups(params.slug))
  }, []);

  useEffect(() => {
    if (incubatedStartup) {
      setStartupData(incubatedStartup);
      setPendingRequest(incubatedStartup.requests?.filter(r => (r.status === 'requested') && r.type == "resource"));
      setPendingOfficeRequests(incubatedStartup.requests?.filter(r => (r.status === 'requested') && r.type == "office_space"));
      setpreviousRequests(incubatedStartup.requests?.filter(r => r.status !== 'requested') || []);
    }
  }, [incubatedStartup]);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Building2 },
    { id: 'founder', label: 'Founder', icon: User },
    { id: 'mentors', label: 'Mentors', icon: Users },
    { id: 'facilities', label: 'Facilities', icon: Warehouse },
    { id: 'pending', label: 'Pending', icon: Clock },
    { id: 'previous', label: 'Previous', icon: FileText }
  ];

  const renderOverviewTab = () => (
    <div className="space-y-8">
      {/* Header Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8">
          <div className="flex items-start gap-8">

            {startupData.startupLogo ? (
              <img
                src={startupData.startupLogo}
                alt="Startup Logo"
                className="w-36 h-36 rounded-2xl object-cover border border-gray-100 shadow-sm"
              />
            ) : (
              <div className="w-36 h-36 bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl flex items-center justify-center">
                <Building2 className="w-12 h-12 text-blue-400" />
              </div>
            )}
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold text-gray-900">
                  {startupData.startupName || 'Unnamed Startup'}
                </h1>
                <div className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-green-50 text-green-700 border border-green-100">
                  {startupData.status || 'Status Unknown'}
                </div>
              </div>
              <p className="mt-4 text-gray-600 leading-relaxed text-lg">
                {startupData.ideaDescription || 'No description available'}
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-100 bg-gray-50/50 p-8">
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-3">Concept Note</h3>
              <DocumentLink href={startupData.conceptNote} label="Concept Note" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-gray-500 mb-3">Aspect Note</h3>
              <DocumentLink href={startupData.aspectNote} label="Aspect Note" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-6">
        <StatCard
          icon={Users}
          label="Team Size"
          value={startupData.teamSize || '0'}
          color="blue"
        />
        <StatCard
          icon={Building2}
          label="Founded"
          value={startupData.foundedYear || 'N/A'}
          color="green"
        />
        <StatCard
          icon={Warehouse}
          label="Resources"
          value={startupData.resources?.length || '0'}
          color="purple"
        />
      </div>
      <RequestDocModal startupId={params.slug} />
    </div>
  );

  const renderFounderTab = () => {
    const founder = startupData.founder || {};
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-8">Founder Details</h2>
          <div className="grid grid-cols-2 gap-12">
            <div className="space-y-6">
              <FounderDetail label="Name" value={founder.name} icon={User} />
              <FounderDetail label="Email" value={founder.email} icon={Mail} />
              <FounderDetail label="Phone" value={founder.phone} icon={Phone} />
            </div>
            <div className="space-y-6">
              <FounderDetail label="Education" value={founder.education} icon={GraduationCap} />
              <FounderDetail label="Experience" value={founder.experience} icon={Briefcase} />
              <div>
                <label className="text-sm font-medium text-gray-500 block mb-3">Resume</label>
                <DocumentLink href={founder.resume} label="Resume" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const renderMentorsTab = () => {
    const mentorSessions = startupData.mentorSessions || [];
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Mentor Sessions</h2>
        {mentorSessions.length > 0 ? (
          <div className="grid gap-4">
            {mentorSessions.map(session => (
              <div key={session.id} className="border border-gray-100 rounded-xl p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{session.mentor?.name || 'Unknown Mentor'}</h3>
                    <p className="text-gray-500 mt-1">
                      {session.date ? new Date(session.date).toLocaleDateString() : 'Date not set'}
                    </p>
                    <p className="text-gray-600 mt-2">Location: {session.place || 'Location not specified'}</p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${session.status === 'approved'
                    ? 'bg-green-50 text-green-700 border border-green-100'
                    : 'bg-red-50 text-red-700 border border-red-100'
                    }`}>
                    {session.status || 'Unknown Status'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-xl">
            <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No mentor sessions scheduled</p>
          </div>
        )}
      </div>
    );
  };
  const renderFacilitiesTab = () => (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-8 space-y-8">
        <h2 className="text-2xl font-bold text-gray-900">Allocated Facilities</h2>

        {/* Office Space Section */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Warehouse className="w-5 h-5 text-blue-600" />
            Office Space
          </h3>
          {startupData.officeSpace ? (
            <div className="border border-gray-100 rounded-xl p-6 bg-gray-50/50">
              <div className="grid grid-cols-2 gap-6">
                <FounderDetail label="Room Name" value={startupData.officeSpace.roomName} icon={Building2} />
                <FounderDetail
                  label="Status"
                  value={startupData.officeSpace.status}
                  icon={Clock}
                  valueClassName={`capitalize ${startupData.officeSpace.status === 'occupied' ? 'text-green-600' : 'text-gray-600'}`}
                />
              </div>
            </div>
          ) : (
            <div className="text-center py-8 bg-gray-50 rounded-xl">
              <Building2 className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No office space allocated</p>
            </div>
          )}
        </div>

        {/* Resources Section */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Warehouse className="w-5 h-5 text-purple-600" />
            Allocated Resources
          </h3>
          {startupData.resources?.length > 0 ? (
            <div className="grid grid-cols-2 gap-4">
              {startupData.resources.map(resource => (
                <div key={resource.resourceId} className="border border-gray-100 rounded-xl p-6 bg-gray-50/50">
                  <div className="grid grid-cols-2 gap-4">
                    <FounderDetail
                      label="Resource"
                      value={resource.resource.resourceName}
                      icon={Briefcase}
                    />
                    <FounderDetail
                      label="Quantity"
                      value={resource.issuedQuantity}
                      icon={GraduationCap}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 bg-gray-50 rounded-xl">
              <Warehouse className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500">No resources allocated</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderPendingTab = () => (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-8 space-y-8">
        <h2 className="text-2xl font-bold text-gray-900">Pending Requests</h2>

        {/* Resource Requests */}
        {pendingRequests.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Warehouse className="w-5 h-5 text-purple-600" />
              Resource Requests
            </h3>
            <Equipment requests={pendingRequests} />
          </div>
        )}

        {/* Office Space Requests */}
        {pendingOfficeRequests.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-blue-600" />
              Office Space Requests
            </h3>
            <div className="grid gap-4">
              {pendingOfficeRequests.map(request => (
                <div key={request.id} className="border border-gray-100 rounded-xl p-6 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">Office Space Request</h4>
                      <div className="space-y-2 text-sm text-gray-600">
                        <p><span className="font-medium">Requested:</span> {new Date(request.createdAt).toLocaleDateString()}</p>
                        {request.requirements && (
                          <p><span className="font-medium">Requirements:</span> {request.requirements}</p>
                        )}
                        {request.preferredLocation && (
                          <p><span className="font-medium">Preferred Location:</span> {request.preferredLocation}</p>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <OfficeSpaceAssignModal
                        request={request}
                        startupId={params.slug}
                        trigger={
                          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium">
                            Assign Space
                          </button>
                        }
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* No Requests Message */}
        {pendingRequests.length === 0 && pendingOfficeRequests.length === 0 && (
          <div className="text-center py-12 bg-gray-50 rounded-xl">
            <Clock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No pending requests</p>
          </div>
        )}
      </div>
    </div>
  );

  const renderPreviousTab = () => (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Previous Requests</h2>
        {previousRequests.length > 0 ? (
          <div className="grid gap-4">
            {previousRequests.map(request => (
              <div key={request.id} className="border border-gray-100 rounded-xl p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      {request.type === 'resource' ? (
                        <Warehouse className="w-5 h-5 text-purple-600" />
                      ) : (
                        <Building2 className="w-5 h-5 text-blue-600" />
                      )}
                      <h3 className="text-lg font-semibold text-gray-900 capitalize">
                        {request.type === 'office_space' ? 'Office Space Request' : 'Resource Request'}
                      </h3>
                    </div>

                    {request.type === 'resource' && request.resource && (
                      <div className="mt-1">
                        <p className="text-gray-600">
                          {request.resource.resourceName}
                        </p>
                        <p className="text-sm text-gray-500">
                          Requested: {request.requestedQuantity} • Approved: {request.approvedQuantity || 0}
                        </p>
                      </div>
                    )}

                    {request.type === 'office_space' && (
                      <div className="mt-1">
                        {request.requirements && (
                          <p className="text-gray-600">{request.requirements}</p>
                        )}
                        {request.preferredLocation && (
                          <p className="text-sm text-gray-500">
                            Preferred Location: {request.preferredLocation}
                          </p>
                        )}
                      </div>
                    )}

                    <p className="text-gray-500 text-sm mt-2">
                      {new Date(request.createdAt).toLocaleDateString()} •
                      <span className="ml-2">Last updated: {new Date(request.updatedAt).toLocaleDateString()}</span>
                    </p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${request.status === 'approved'
                    ? 'bg-green-50 text-green-700 border border-green-100'
                    : 'bg-red-50 text-red-700 border border-red-100'
                    }`}>
                    {request.status}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-gray-50 rounded-xl">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500">No previous requests</p>
          </div>
        )}
      </div>
    </div>
  );


  const renderTabContent = () => {
    if (!startupData) {
      return (
        <div className="flex items-center justify-center h-full">
          <div className="text-center p-8">
            <div className="animate-spin w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full mx-auto mb-4"></div>
            <p className="text-gray-600">Loading startup details...</p>
          </div>
        </div>
      );
    }

    switch (activeTab) {
      case 'overview':
        return renderOverviewTab();
      case 'founder':
        return renderFounderTab();
      case 'mentors':
        return renderMentorsTab();
      case 'facilities':
        return renderFacilitiesTab();
      case 'pending':
        return renderPendingTab();
      case 'previous':
        return renderPreviousTab();
      default:
        return null;
    }
  };



  return (
    <>
      {loading && <Spinner />}
      <div className=' w-full  fixed'>
        <NavigationButtons />
      </div>
      <div className="h-screen flex bg-gray-50">

        {/* Sticky Sidebar */}
        <div className="w-72 fixed  flex-shrink-0">

          <div className="h-full   mt-[50px] overflow-y-auto bg-white border-r border-gray-200 ">
            <div className="sticky top-0 p-6 space-y-6">
              <div className="mb-2">
                {startupData?.startupLogo ? (
                  <img
                    src={startupData.startupLogo}
                    alt="Startup Logo"
                    className="w-full h-40 rounded-xl object-cover shadow-sm"
                  />
                ) : (
                  <div className="w-full h-40 bg-gradient-to-br from-[#1E3A84]/10 to-[#1E3A84]/20 rounded-xl flex items-center justify-center">
                    <Building2 className="w-12 h-12 text-[#1E3A84]" />
                  </div>
                )}
              </div>

              <h3 className="font-semibold text-lg text-gray-800">
                {startupData?.startupName || 'Startup Details'}
              </h3>

              <nav className="space-y-1.5">
                {tabs.map(tab => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-left transition-all duration-200 
                      ${activeTab === tab.id
                          ? 'bg-[#1E3A84] text-white shadow-sm'
                          : 'text-gray-600 hover:bg-gray-50'}`}
                    >
                      <Icon className="w-4 h-4" />
                      <span className="font-medium text-sm">{tab.label}</span>
                      {activeTab === tab.id && (
                        <ChevronRight className="w-4 h-4 ml-auto" />
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>
        </div>


        <div className=" ml-72 flex-1 overflow-hidden">

          <div className="max-w-5xl mx-auto p-6 pb-16">
            <div className="bg-white rounded-xl shadow-sm p-6">
              {renderTabContent()}
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default StartupDetails;