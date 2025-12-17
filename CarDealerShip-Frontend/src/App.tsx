import { BrowserRouter } from "react-router-dom";
import Header from "./components/Header";
import AppRoutes from "./routes/AppRoutes";
import Footer from "./components/Footer";
import { ApolloClient, InMemoryCache } from "@apollo/client";
import { ApolloProvider } from "@apollo/client/react";
import { HttpLink } from "@apollo/client";
const GraphqlUrl=import.meta.env.VITE_BASE_URL
const client = new ApolloClient({
  link: new HttpLink({ uri: GraphqlUrl }),
  cache: new InMemoryCache(),
});
function App() {
  return (
    <>
      <BrowserRouter>
        <ApolloProvider client={client}>
          <Header />
          <AppRoutes />
          <Footer />
        </ApolloProvider>
      </BrowserRouter>
    </>
  );
}

export default App;
