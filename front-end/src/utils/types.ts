export interface LoginResponse {
    token: string;
}

export type SignupResponse = {
    user: {
        id: number;
        username: string;
    };
    token: string;
};

export interface User {
    id: string;
    username: string;
}

export type Event = {
    id: number;
    title: string;
    description: string | null;
    event_date: string;
    max_participants: number;
    owner_id: number;
    participants: number;
    joined: boolean;
};