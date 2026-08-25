import MinimalTemplate from './MinimalTemplate';
import DarkTemplate from './DarkTemplate';

// This is the template mapping system.
// When we know the user's templateId ("minimal" or "dark"),
// we look it up here to get the correct React component to render.
const templateMap = {
  minimal: MinimalTemplate,
  dark: DarkTemplate,
};

export default templateMap;
