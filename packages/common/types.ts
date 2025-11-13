import {z} from "zod";

export const modelZodType = z.object({

    name: z.string(),
    type: z.enum(["Man", "Woman", "Others"]),
    ethnicity: z.enum(["White", "Black", "Asian", "Indian"]),
    age:z.number(),
    eyeColor:z.enum(["White", "Black", "Blue", "Green", "Blue", "Brown"]),
    bald:z.boolean(),
    images:z.array(z.string())
})


export const generateImage = z.object({
    modelId:z.string(),
    prompt:z.string(),
    num:z.number()
})

export const generateImageFromPack = z.object({
    modelId:z.string(),
    packId:z.string()
    
}) 