import React, { useEffect, useState } from "react";
import api from "../api/axios";
import Layout from "../components/Layout";

const Catalog = () => {
  const [beanOfTheDay, setBeanOfTheDay] = useState("");

  useEffect(() => {
    api
      .get("/beanoftheday")
      .then((res) => setBeanOfTheDay(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <Layout>
      <div className="overflow-x-auto">
        <h2 className="font-bold">Bean of the Day</h2>
        <h2>{beanOfTheDay.BeanName}</h2>
      </div>
      <div className="overflow-x-auto mt-7">
        <h2 className="font-bold">Sale Price</h2>
        <h2>$ {beanOfTheDay.SalePrice}</h2>
      </div>
      <div className="overflow-x-auto mt-7">
        <h2 className="font-bold">Description</h2>
        <h2>{beanOfTheDay.BeanDesc}</h2>
      </div>
    </Layout>
  );
};

export default Catalog;
