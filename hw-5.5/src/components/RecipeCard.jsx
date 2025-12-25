import Difficulty from './Difficulty';

const RecipeCard = ({ recipe }) => {
  return (
    <div className="recipe-card">
      <div className="image-wrapper">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="recipe-image"
          loading="lazy"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/800x260/eeeeee/666666?text=Фото+не+завантажилося";
            e.target.alt = "Зображення недоступне";
          }}
        />
        <div className="image-overlay" />
      </div>
      <div className="card-content">
        <h3 className="title">{recipe.title}</h3>
        <div className="meta">
          <span>⏰ {recipe.time} min</span>
          <span>🍽️ {recipe.servings} servings</span>
          <span>🔥 {recipe.calories} calories</span>
        </div>
        <Difficulty level={recipe.difficulty} />
      </div>
    </div>
  );
};

export default RecipeCard;