import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";


const Info = () => {
  const { id } = useParams(); 
  const api = "https://to-dos-api.softclub.tj/api/to-dos";
  const urlImage = "https://to-dos-api.softclub.tj/images";

  const [user, setUser] = useState(null);

  async function get() {
    try {
      const { data } = await axios.get(`${api}/${id}`); 
      setUser(data.data);
    } catch (error) {
      console.log(error);
    }
  }
  useEffect(() => {
    get();
  }, []);
  return (
    <div>
      <div className="w-full bg-gray-100 p-6">
        <div className="w-full bg-white rounded-xl shadow-lg p-6 border border-gray-200">
          <p className="text-3xl font-bold text-gray-800 mb-3">{user?.name}</p>
          <p className="text-gray-700 mb-6">{user?.description}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
            {user?.images?.map((item) => (
              <div
                key={item.id}
                className="rounded-lg shadow-sm border border-gray-200"
              >
                <img
                  src={`${urlImage}/${item.imageName}`}
                  alt=""
                  className="w-full h-80 rounded-2xl object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <br />
      <br />
      <section className="bg-black text-white p-10">
        <p className="font-bold text-3xl text-center">
          Если у вас остались вопросы, оставьте заявку <br /> и мы перезвоним
          вам в ближайшее время
        </p>
        <br />
        <section className="flex justify-center items-center gap-10">
          <input
            className="p-2 border border-white"
            type="text"
            placeholder="Ваше имя"
          />
          <input
            className="p-2 border border-white"
            type="text"
            placeholder="Номер телефона *"
          />
          <input
            className="p-2 border border-white"
            type="text"
            placeholder="Комментарий *"
          />
        </section>
        <br />
        <button className="border border-white block m-auto text-white py-3 px-8">
          Отправить
        </button>{" "}
        <br />
        <p className="text-center">
          Я ознакомлен с политикой конфиденциальности и согласен <br /> на
          обработку персональных данных
        </p>
      </section>
      <div className="w-full bg-gray-100 p-6">
        <div className="w-full bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            Fake Product Title: UltraClean Vacuum 3000
          </h1>

          <p className="text-gray-700 mb-6">
            Meet the UltraClean 3000 — the ultimate cleaning solution for modern
            homes. Designed with powerful suction, low noise, and long battery
            life, it keeps your space spotless without any effort.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            <img
              src="https://images.unsplash.com/photo-1581579188871-c31c0c5329df?w=600"
              className="w-full h-56 object-cover rounded-lg shadow-md"
            />
            <img
              src="https://images.unsplash.com/photo-1599058917212-d750089bc07c?w=600"
              className="w-full h-56 object-cover rounded-lg shadow-md"
            />
            <img
              src="https://images.unsplash.com/photo-1603354350317-6f7aaaef0a5c?w=600"
              className="w-full h-56 object-cover rounded-lg shadow-md"
            />
          </div>

          <p className="text-gray-600 leading-relaxed">
            Features include 3 cleaning modes, smart dust detection, Wi‑Fi
            connectivity, and automatic charging. The UltraClean 3000 is built
            to last with durable materials and a sleek modern design.
          </p>
        </div>
      </div>
      <br />
      <br />
    </div>
  );
};

export default Info;
