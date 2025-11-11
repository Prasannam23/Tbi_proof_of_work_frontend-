export const PERMISSIONS = {
   
    'dashboard': ["admin", "program_manager", "incubation_manager", "investment_manager"],
    'chatDashboard': ["admin", "program_manager", "incubation_manager", "investment_manager"],
    
    
    'incubation': ["admin", "incubation_manager"],
    'incubation/facilities': ["admin", "incubation_manager"],
    'incubation/space': ["admin", "incubation_manager"],
    'incubation/startup-facilites': ["admin", "incubation_manager"],
    'incubation/infrastructure': ["admin", "incubation_manager"],
    'incubation/reports': ["admin", "incubation_manager"],
    'incubation/manage-profiles': ["admin", "incubation_manager"],
    
    // Program 
    'program': ["admin", "program_manager", "incubation_manager", "investment_manager"],
    'program/[id]': ["admin", "program_manager", "incubation_manager", "investment_manager"],
    'program/[id]/selectManager': ["admin"], 
    
    'program/panel': ["admin", "program_manager"],

  
 
    

    'createProgram': ["admin"], 
    'createManager': ["admin"], 
    'createManager/addNewManager': ["admin"],
    'createManager/editManager': ["admin"],
    'createEvent': ["admin", "program_manager" ,"incubation_manager", "investment_manager"],
    
   
    'mentor': ["admin"],
    'mentor/addMentor': ["admin"],
    
   
    'manage-website': ["admin"],
    'manage-website/prototyping-equipments': ["admin"],
    'manage-website/incubator-team': ["admin"],
    'manage-website/seed-committee': ["admin"],
    'manage-website/partners': ["admin"],
    'manage-website/top-startups': ["admin"],
    
    
    'startup': ["admin", "program_manager", "incubation_manager"],
    'startup/[id]': ["admin", "program_manager", "incubation_manager"],
    'incubatedStartup': ["admin", "incubation_manager"],
    'incubatedStartup/[id]': ["admin", "incubation_manager"],
    
  
    'OfficeAllocation': ["admin", "incubation_manager"],
    
    
    'profile': ["admin", "program_manager", "incubation_manager", "investment_manager"],
    
  
}


export const PROGRAMPERMISSIONS = {
    'tab': {
        '0': { 
            'view': ["admin", "program_manager"],
            'edit': ["admin", "program_manager"],
            'delete': ["admin"],
            'approve': ["admin", "program_manager"],
            'reject': ["admin", "program_manager"]
        },
        '1': { 
            'view': ["admin", "program_manager"],
            'edit': ["admin"],
            'add': ["admin"],
            'remove': ["admin"]
        },
        '2': {
            'view': ["admin"],
            'edit': ["admin"],
            'add': ["admin"],
            'delete': ["admin"]
        },
        '3': {
            'view': ["admin", "program_manager", "incubation_manager", "investment_manager"],
            'edit': ["admin"],
            'toggle_registration': ["admin"],
            'delete_program': ["admin"]
        },
        '4': {
            'view': ["admin", "program_manager", "incubation_manager"],
            'edit': ["admin", "incubation_manager"],
            'export': ["admin", "program_manager"]
        },
        '5': { 
            'view': ["admin", "program_manager"],
            'edit': ["admin"],
            'add': ["admin"],
            'delete': ["admin"]
        }
    }
}