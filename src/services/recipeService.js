import axiosInstance from "../api/axiosInstance"

export const getRecipes = async (categoryId = null, sort = null, cursor = null) => {
    const params = {}
    if(categoryId) params.categoryId = categoryId;
    if(sort) params.sort = sort
    if(cursor) params.cursor = cursor
    const response = await axiosInstance.get('/Recipes/Get-recipes', {params});
    return response.data
}
export const getRecipesByHealthCondition = async (healthConditionId) => {
    const response = await axiosInstance.get('/Recipes/filter-by-health', {
        params: {healthConditionId}
    });

    return response.data
}
export const getCategories = async () => {
    const response = await axiosInstance.get('/RecipeCategory/get-recipe-categories')
    console.log("Recipe categories",response.data);
    return response.data;
}

export const getHealthConditions = async () => {
    const response = await axiosInstance.get('/Recipes/health-conditions')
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

export const getLatestRecipes = async () => {
    const response = await axiosInstance.get("/recipes/latest-recipes")
    return response.data
}

export const addComment = async (recipeId, content, parentCommentId = null) => {
    const response = await axiosInstance.post(`/recipes/${recipeId}/comments`, {
        content,
        parentCommentId
    })
    return response.data
}

export const getIngredients = async () => {
    const response = await axiosInstance.get('/Ingredients/Get-all-ingredients')
    return response.data
}
export const getUnits = async () => {
    const response = await axiosInstance.get('/IngredientUnits/Get-ingredient-units')
    return response.data
}
export const createRecipe = async (formData) => {
    const response = await axiosInstance.post('/Recipes/Add-recipe', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
    })
    return response.data
}

export const updateRecipe = async (id, formData) => {
    const response = await axiosInstance.put(`/Recipes/update-recipe/${id}`, formData, {
        headers: {'Content-Type': 'multipart/form-data'}
    });
    return response.data;
}

export const toggleSaveRecipe = async (recipeId) =>{
    const response = await axiosInstance.post(`SavedRecipes/toggle-save/${recipeId}`);
    return response.data;
}

export const getSavedRecipes = async () => {
    const response = await axiosInstance.get('SavedRecipes/my-saved-recipes');
    return response.data;
}

export const getMyRecipes = async () => {
    const response = await axiosInstance.get('/Recipes/my-recipes')
    return response.data
}

export const checkIsRecipeSaved = async (recipeId) => {
    const response = await axiosInstance.get(`SavedRecipes/is-saved${recipeId}`);
    return response.data;
}

export const getPublicProfile = async (userId) => {
    const response = await axiosInstance.get(`/Auth/profile/${userId}`)
    return response.data
}

export const getRecipesByUser = async (userId) => {
    const response = await axiosInstance.get(`/Recipes/by-user/${userId}`)
    return response.data
}