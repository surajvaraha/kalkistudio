export interface Site {
    id: number;
    name: string;
    biomass_type: number;
    biomass_name: string;
    status: "ACCEPTED" | "REJECTED" | "PENDING" | "COMPLETED";
    excavation_start_date: number;
    created_at: number;
}

export interface Facility {
    id: number;
    name: string;
    state: string;
    district: string;
    status: "ACTIVE" | "INACTIVE" | "PENDING_APPROVAL" | "PLANNED";
    biomass_type: number;
    biomass_name: string;
    type: "ARTISANAL" | "INDUSTRIAL";
    water_source: string;
}

export interface BiomassDispatch {
    id: number;
    site_id: number;
    site_name: string;
    facility_id: number;
    facility_name: string;
    vehicle_no: string;
    quantity: number;
    moisture: number;
    status: "TRANSIT" | "DELIVERED";
    created_at: number;
}

export interface BiocharDispatch {
    id: number;
    facility_id: number;
    facility_name: string;
    vehicle_no: string;
    quantity: number;
    status: "TRANSIT" | "DELIVERED";
    type: "SELL" | "DISPATCH";
    created_at: number;
}

export interface Cycle {
    id: number;
    facility_id: number;
    facility_name: string;
    progress_status: "STARTED" | "KILN_SELECTION" | "MOISTURE_READING" | "START_PROCESS" | "MID_PROCESS" | "END_PROCESS" | "QUENCHING_COMPLETED" | "SAMPLE_COLLECTED" | "COMPLETED" | "INCOMPLETE";
    start_time: number;
    end_time?: number;
}

export const mockSites: Site[] = [
    {
        id: 1,
        name: "Karnataka Green Ridge",
        biomass_type: 1,
        biomass_name: "Coconut Shells",
        status: "ACCEPTED",
        excavation_start_date: 1704067200,
        created_at: 1704067200,
    },
    {
        id: 2,
        name: "Tamil Nadu Biohub",
        biomass_type: 2,
        biomass_name: "Rice Husk",
        status: "PENDING",
        excavation_start_date: 1706745600,
        created_at: 1706745600,
    },
    {
        id: 3,
        name: "Andhra Coastal Site",
        biomass_type: 1,
        biomass_name: "Coconut Shells",
        status: "COMPLETED",
        excavation_start_date: 1698796800,
        created_at: 1698796800,
    },
];

export const mockFacilities: Facility[] = [
    {
        id: 101,
        name: "Tumakuru Artisanal Unit 1",
        state: "Karnataka",
        district: "Tumakuru",
        status: "ACTIVE",
        biomass_type: 1,
        biomass_name: "Coconut Shells",
        type: "ARTISANAL",
        water_source: "BOREWELL",
    },
    {
        id: 102,
        name: "Coimbatore Industrial Plant",
        state: "Tamil Nadu",
        district: "Coimbatore",
        status: "ACTIVE",
        biomass_type: 2,
        biomass_name: "Rice Husk",
        type: "INDUSTRIAL",
        water_source: "TANKER",
    },
    {
        id: 103,
        name: "Nellore Pilot Site",
        state: "Andhra Pradesh",
        district: "Nellore",
        status: "PENDING_APPROVAL",
        biomass_type: 1,
        biomass_name: "Coconut Shells",
        type: "ARTISANAL",
        water_source: "RIVER",
    },
];

export const mockBiomassDispatches: BiomassDispatch[] = [
    {
        id: 501,
        site_id: 1,
        site_name: "Karnataka Green Ridge",
        facility_id: 101,
        facility_name: "Tumakuru Artisanal Unit 1",
        vehicle_no: "KA-01-MH-1234",
        quantity: 12.5,
        moisture: 18.2,
        status: "DELIVERED",
        created_at: 1705401600,
    },
    {
        id: 502,
        site_id: 2,
        site_name: "Tamil Nadu Biohub",
        facility_id: 102,
        facility_name: "Coimbatore Industrial Plant",
        vehicle_no: "TN-37-AB-5678",
        quantity: 15.0,
        moisture: 15.5,
        status: "TRANSIT",
        created_at: 1705416000,
    },
];

export const mockBiocharDispatches: BiocharDispatch[] = [
    {
        id: 601,
        facility_id: 101,
        facility_name: "Tumakuru Artisanal Unit 1",
        vehicle_no: "KA-01-XY-9000",
        quantity: 5.2,
        status: "DELIVERED",
        type: "SELL",
        created_at: 1705408800,
    },
    {
        id: 602,
        facility_id: 102,
        facility_name: "Coimbatore Industrial Plant",
        vehicle_no: "TN-37-ZZ-1111",
        quantity: 10.0,
        status: "TRANSIT",
        type: "DISPATCH",
        created_at: 1705423200,
    },
];

export const mockCycles: Cycle[] = [
    {
        id: 701,
        facility_id: 101,
        facility_name: "Tumakuru Artisanal Unit 1",
        progress_status: "COMPLETED",
        start_time: 1705394400,
        end_time: 1705408800,
    },
    {
        id: 702,
        facility_id: 101,
        facility_name: "Tumakuru Artisanal Unit 1",
        progress_status: "MID_PROCESS",
        start_time: 1705416000,
    },
];
