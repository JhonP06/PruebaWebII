export interface Futurama{
    id:number;
    name: string;
    gender: string;
    status: string;
    species: string;
    createdAt: string;
    image: string;

}

export interface ApiRes{
    count: number;
    productos: Futurama[];
}