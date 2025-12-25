import RecipeCard from './RecipeCard';
import { recipes } from '../data/recipes';

const RecipeList = () => {
  return (
    <>
      <h1>Рецепти</h1>
      <div className="recipe-grid">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}
      </div>
    </>
  );
};

export default RecipeList;