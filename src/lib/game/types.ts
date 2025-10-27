export interface PlayerState {
    x: number;
    y: number;
    vx: number;
    vy: number;
    facingRight: boolean;
    isGrounded: boolean;
    isMoving: boolean;
    walkCycle: number;
}

export interface EnemyState {
    id: number;
    x: number;
    y: number;
    vx: number;
    vy: number;
    facingRight: boolean;
    direction: number;
    patrolRange: { start: number; end: number };
    isGrounded: boolean;
}

export interface ProjectileState {
    id: number;
    x: number;
    y: number;
    direction: number;
}
