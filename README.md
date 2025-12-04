# React Hooks
Normal JS untilities Funtions in react...
--useState() super powerful state variables in react

always create useState inside the function component.
Always call it top of the component
Never use useState inside the conditional statement
Never use useState inside the looping statements
Never use useState inside the functions

const [variable, function to update state variabl setVariable] = userState(defaultvalue);
when ever the state variable updates react triggers reconciliation cycle to re renders the component(UI)
React make dome operations super fast...
Rerendering superfast with react.
Diff Algorithm

Virtual DOM


# nomal variable
const var1 = [];

Call API from React API...
PageLoad ==> Call API ==> Render UI

PageLoad ==> Render UI ==> Call Api ==> Re Render Application with data from API Approch always followed in React


--useEffect() comes from react library and imported as named import

useEffect(callback funtion(), dependency array[])
call back funcetion is called after the page is rendered.

if no dependency array ==> useEffect is called after every render
  useEffect(() => {
    fetchRestaurants();
  });

if dependency array  is Empty==> useEffect is called only on initial render(only once when the componnet rendered for the firsttime)
  useEffect(() => {
    fetchRestaurants();
  }, []);

if dependency array  is Empty==> useEffect is called everytime stateVariable is changed
  useEffect(() => {
    fetchRestaurants();
  }, [stateVariable]);

  // start, stop, test, restart  only have the short hand commands 
  npm start === npm run start
  npm dev != npm run dev