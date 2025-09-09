import Counter from './Counter';
import NameAndEmailCrud from './crudApp/NameAndEmailCrud';
import NameCrud from './crudApp/NameCrud';
import TodoListCrud from './crudApp/TodoListCrud';
import DragAndDrop from './DragAndDrop';
import { useResizeScreen } from './hooks/useResizeScreen';
import StarRating from './StarRating';
import TextChange from './TextChange';
import ThemeChange from './ThemeChange';
import Timer from './Timer00:00:00';
import { commonJS } from './commonJs/commonJS.js';
import BoxesWithMediaQuery from './reactWithCSS/BoxesWithMediaQuery.tsx';
import SimpleSearchFilter from './SimpleSearchFilter.tsx';
import Sorting from './Ecommerce/Sorting.tsx';
// import { useFetch } from './hooks/useFetch';
function App() {
  // const { width } = useResizeScreen();
  // const { data, loading, error } = useFetch();
  // console.log('data', data);

  commonJS();
  return (
    <div>
      <h5>App File</h5>
      {/* <h6>{`Screen width is ${width}`}</h6>
      <ThemeChange />
      <TextChange />
      <Counter /> */}
      {/* <TodoListCrud /> */}
      {/* <NameAndEmailCrud /> */}
      {/* <NameCrud /> */}
      {/* <StarRating /> */}
      {/* <Timer /> */}
      {/* <DragAndDrop /> */}
      {/* <BoxesWithMediaQuery /> */}
      {/* <SimpleSearchFilter /> */}
      <Sorting />
    </div>
  );
}

export default App;
