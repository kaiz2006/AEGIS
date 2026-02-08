export declare enum UserRole {
    VIEWER = "VIEWER",
    ANALYST = "ANALYST",
    SUPERVISOR = "SUPERVISOR",
    ADMIN = "ADMIN"
}
export declare class User {
    id: string;
    username: string;
    passwordHash: string;
    roles: UserRole[];
    active: boolean;
    createdAt: Date;
    updatedAt: Date;
}
