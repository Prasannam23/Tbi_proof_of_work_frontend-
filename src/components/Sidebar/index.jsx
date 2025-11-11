'use client';
import { SidebarItem } from './sliderbarLinkcomponent';
import { AdditionSidebarItem } from './sidebaraddiitonallink';
import { useSelector } from 'react-redux';
import { InactiveSidebarItem } from './inactiveSideBar';
import { hasPermission, hasSubItemAccess } from '../../utils/permissionUtils';

export function Sidebar() {
  const { loading: fetchSchemesLoading, programs } = useSelector(
    state => state.ProgramReducer,
  );
  const { data: adminData } = useSelector(state => state.getAdminDetails);

  // Get user role from admin data, fallback to 'admin' for backward compatibility
  const userRole = adminData?.role || 'admin';

  const sidebarItems = [
    {
      type: 'item',
      name: 'Dashboard',
      link: '/admin/dashboard',
      imgSrc: '/projects1.svg',
      hoverImgSrc: '/projects.svg',
      label: 'Dashboard',
      marginTop: 'mt-[13px]',
      component: 'SidebarItem',
    },
    {
      type: 'item',
      name: 'Chat Dashboard',
      link: '/admin/chatDashboard',
      imgSrc: '/projects1.svg',
      hoverImgSrc: '/projects.svg',
      label: 'Chat Dashboard',
      marginTop: 'mt-[13px]',
      component: 'SidebarItem',
    },
    {
      type: 'parent',
      name: 'Incubation',
      link: '/admin/incubation',
      imgSrc: '/projects1.svg',
      hoverImgSrc: '/projects.svg',
      label: 'Incubation',
      marginTop: 'mt-[10px]',
      component: 'InactiveSidebarItem',
      subItems: [
        {
          name: 'Facilities Requested',
          link: '/admin/incubation/facilities',
          imgSrc: '/inactive.svg',
          hoverImgSrc: '/projects.svg',
          label: 'Facilites Requested',
          component: 'AdditionSidebarItem',
        },
        {
          name: 'Office Space',
          link: '/admin/incubation/space',
          imgSrc: '/inactive.svg',
          hoverImgSrc: '/projects.svg',
          label: 'Office Space',
          component: 'AdditionSidebarItem',
        },
        {
          name: 'Startup Facilities',
          link: '/admin/incubation/startup-facilites',
          imgSrc: '/inactive.svg',
          hoverImgSrc: '/projects.svg',
          label: 'Startup-Facilities',
          component: 'AdditionSidebarItem',
        },
      ],
    },
    {
      type: 'parent',
      name: 'Program',
      link: '/admin/program',
      imgSrc: '/projects1.svg',
      hoverImgSrc: '/projects.svg',
      label: 'Program',
      marginTop: 'mt-[10px]',
      component: 'SidebarItem',
      isDynamic: true,
    },
    {
      type: 'parent',
      name: 'Quick Links',
      link: '#',
      imgSrc: '/projects1.svg',
      hoverImgSrc: '/projects.svg',
      label: 'Quick Links',
      marginTop: 'mt-[10px]',
      marginBottom: 'mb-10',
      component: 'InactiveSidebarItem',
      subItems: [
        {
          name: 'Add Program',
          link: '/admin/createProgram',
          imgSrc: '/inactive.svg',
          hoverImgSrc: '/projects.svg',
          label: 'Add Program',
          component: 'AdditionSidebarItem',
        },
        {
          name: 'Add Manager',
          link: '/admin/createManager',
          imgSrc: '/inactive.svg',
          hoverImgSrc: '/projects.svg',
          label: 'Add Manager',
          component: 'AdditionSidebarItem',
        },
        {
          name: 'Manage Events',
          link: '/admin/createEvent',
          imgSrc: '/inactive.svg',
          hoverImgSrc: '/projects.svg',
          label: 'Manage Events',
          component: 'AdditionSidebarItem',
        },
        {
          name: 'Manage Mentors',
          link: '/admin/mentor',
          imgSrc: '/inactive.svg',
          hoverImgSrc: '/projects.svg',
          label: 'Manage Mentors',
          component: 'AdditionSidebarItem',
        },
        {
          name: 'Manage Website',
          link: '/admin/manage-website',
          imgSrc: '/inactive.svg',
          hoverImgSrc: '/projects.svg',
          label: 'Manage Website',
          component: 'SidebarItem',
        },
        {
          name: 'Prototyping Equipments',
          link: '/admin/manage-website/prototyping-equipments',
          imgSrc: '/inactive.svg',
          hoverImgSrc: '/projects.svg',
          label: 'Prototyping Equipments',
          component: 'AdditionSidebarItem',
        },
        {
          name: 'Incubator Team',
          link: '/admin/manage-website/incubator-team',
          imgSrc: '/inactive.svg',
          hoverImgSrc: '/projects.svg',
          label: 'Incubator Team',
          component: 'AdditionSidebarItem',
        },
        {
          name: 'Seed Committee',
          link: '/admin/manage-website/seed-committee',
          imgSrc: '/inactive.svg',
          hoverImgSrc: '/projects.svg',
          label: 'Seed Committee',
          component: 'AdditionSidebarItem',
        },
        {
          name: 'TBI Partners',
          link: '/admin/manage-website/partners',
          imgSrc: '/inactive.svg',
          hoverImgSrc: '/projects.svg',
          label: 'TBI Partners',
          component: 'AdditionSidebarItem',
        },
        {
          name: 'Best Startups',
          link: '/admin/manage-website/top-startups',
          imgSrc: '/inactive.svg',
          hoverImgSrc: '/projects.svg',
          label: 'Best Startups',
          component: 'AdditionSidebarItem',
        },
      ],
    },
  ];

  const renderSidebarComponent = item => {
    const props = {
      imgSrc: item.imgSrc,
      hoverImgSrc: item.hoverImgSrc,
      label: item.label,
      link: item.link,
    };

    switch (item.component) {
      case 'SidebarItem':
        return <SidebarItem {...props} />;
      case 'AdditionSidebarItem':
        return <AdditionSidebarItem {...props} />;
      case 'InactiveSidebarItem':
        return <InactiveSidebarItem {...props} />;
      default:
        return null;
    }
  };

  const shouldShowParentItem = item => {
    if (item.type === 'item') {
      return hasPermission(userRole, item.link);
    }

    if (item.type === 'parent') {
      // For parent items, check if user has permission to main item OR any sub-item
      const hasMainPermission = hasPermission(userRole, item.link);
      const hasSubPermission = item.subItems
        ? hasSubItemAccess(
            item.subItems.map(sub => ({ link: sub.link })),
            userRole,
          )
        : false;

      return hasMainPermission || hasSubPermission || item.isDynamic;
    }

    return false;
  };
  return (
    <div className="mx-[1%] flex h-auto flex-col items-start justify-start overflow-x-hidden overflow-y-hidden bg-[#FDFDFD]">
      {/* Logo section */}
      <div className="mt-[50px] flex w-full flex-row justify-center pr-[4%]">
        <img src="/kiet.svg" className="mr-3 h-[57px]" />
        <img src="/tbi.svg" className="h-[57px]" />
      </div>

      {sidebarItems.map((item, index) => {
        if (!shouldShowParentItem(item)) return null;

        return (
          <div
            key={index}
            className={`w-full ${item.marginTop || ''} ${item.marginBottom || ''}`}
          >
            {renderSidebarComponent(item)}

            {item.subItems && (
              <div className="flex w-full flex-col justify-center">
                {item.subItems.map((subItem, subIndex) => {
                  if (!hasPermission(userRole, subItem.link)) return null;

                  return (
                    <div key={subIndex}>{renderSidebarComponent(subItem)}</div>
                  );
                })}
              </div>
            )}

            {item.isDynamic && hasPermission(userRole, item.link) && (
              <div className="flex w-full flex-col justify-center">
                {programs.map((program, programIndex) => (
                  <AdditionSidebarItem
                    key={programIndex}
                    imgSrc="/inactive.svg"
                    hoverImgSrc="/projects.svg"
                    label={program.schemeName}
                    link={`/admin/program/${program.id}`}
                  />
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
