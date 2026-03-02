import type { CharacterResponse } from "../types/characterResponse.type";

const url = import.meta.env.VITE_BASE_URL;

export const characterService = {
    getAll: (params: {page?:number, name?: string}) => {
        const query = new URLSearchParams();
        if(params?.page) query.append("page", params.page.toString());
        if(params?.name) query.append("name", params.name);

        return `${url}/character?${query.toString()}`;
    },


    getById: (id:number) => `${url}/character/${id}`,
}