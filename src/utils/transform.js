function formatDate(date) {
  return new Date(date).toLocaleDateString('en-GB');
}

const transformActivityData = activityData => {
  return activityData?.map(activity => {
    return {
      id: activity?.id,
      title: activity?.title,
      assignedTo: activity?.assignedTo?.name,
      description: activity?.description,
      date: formatDate(activity?.date),
      createdDate:formatDate(activity?.createdAt),
    };
  });
};

const transformAnnouncementData=announcementData=>{
    return announcementData?.map((announcement)=>{
        return{
            ...announcement,
            date:formatDate(announcement?.createdAt)
        }
    })
}


const transformPeopleAddData=(data)=>{
  return {
    ...data,
    name:data?.name,
    link:data?.link,
    designation:data?.designation
  }
}

 const formatDateForInput = (dateString) => {
        if (!dateString) return '';
        if (/^\d{4}-\d{2}-\d{2}$/.test(dateString)) {
          return dateString;
        }
        try {
          const date = new Date(dateString);
          if (!isNaN(date.getTime())) {
            return date.toISOString().split('T')[0];
          }
        } catch (error) {
          console.error("Date parsing error:", error);
        }
        
        return '';
      };
export { transformActivityData,transformAnnouncementData,transformPeopleAddData,formatDateForInput};
