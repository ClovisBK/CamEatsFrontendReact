import axiosInstance from "../api/axiosInstance"

export const getRecipes = async (categoryId = null, sort = null) => {
    const params = {}
    if(categoryId) params.categoryId = categoryId;
    if(sort) params.sort = sort
    const response = await axiosInstance.get('/Recipes/Get-recipes', {params});
    console.log(response.data);
    return response.data.recipes;
}
export const getCategories = async () => {
    const response = await axiosInstance.get('/RecipeCategory/get-recipe-categories')
    console.log("Recipe categories",response.data);
    return response.data;
}

export const searchRecipes = async (term) => {
    const response = await axiosInstance.get('/Recipes/Search-recipe', {params: {term}});
    console.log("Searched recipes", response.data);
    return response.data;
}