
export interface IUnit {
    name: string,
    id: string,
    type: string,
    faction: string,
    faction_type: string,
    points: IPoints,
    composition?: IComposition,
    stats: IStats,
    invuln_save:string | null,
    transport:string | null,
    weapons:IWeapons,
    abilities: Array<IAbility> | [],
    special_rules: Array<string> | [],
    keywords: Array<string> | [],
}

export interface IAbility{
    name: string,
    description: string | null,
}

export interface IComposition{
    min_models: number | null;
    max_models: number | null,
}

export interface IFactionInfo{
    name: string,
    faction_type: string,
    unit_count: number,
}

export interface IPoints{
    base: number | null,
    variants: Array<IPointsVariant> | [],
}

export interface IPointsVariant{
    models: number,
    points: number,
}

export interface IStats {
    M: string | null,
    T: string | null,
    SV: string | null,
    W: string | null,
    LD: string | null,
    OC: string | null,
}

export interface IWeapon {
    name:string,
    Range:string,
    A:string,
    WS:string | null,
    BS:string | null,
    S:string,
    AP:string,
    D:string,
    Keywords:string,
}

export interface IWeapons{
    ranged: Array<IWeapon>,
    melee: Array<IWeapon>,
}