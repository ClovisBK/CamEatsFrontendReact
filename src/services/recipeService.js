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

export const getRecipeById = async (id) => {
    const response = await axiosInstance.get(`/Recipes/${id}`)
    return response.data
}

export const getRatingDistribution = async (recipeId) => {
    const response = await axiosInstance.get(`/recipes/${recipeId}/ratings/distribution`)
    return response.data
}

export const submitRating = async(recipeId, score) => {
    const response = await axiosInstance.post(`/recipes/${recipeId}/ratings?score=${score}`)
    return response.data
}

export const toggleLike = async (recipeId) => {
    const response = await axiosInstance.post(`/recipes/${recipeId}/likes/toggle`)
    return response.data
}
export const getComments = async (recipeId) => {
    const response = await axiosInstance.get(`/recipes/${recipeId}/comments`)
    return response.data
}

export const addComment = async (recipeId, content, parentCommentId = null) => {
    const response = await axiosInstance.post(`/recipes/${recipeId}/comments`, {
        content,
        parentCommentId
    })
    return response.data
}