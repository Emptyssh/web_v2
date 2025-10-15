import React from "react";
import Image from "next/image";

const Header = () => {
  return (
    <header className="bg-white py-4 shadow-md">
      <div className="container mx-auto flex items-center justify-between">
        {/* Логотип */}
        <div className="text-xl font-bold">
          <Image
              src="/images/лого.png"
              alt="Лого"
              width={82}
              height={45}
              className=""
          />
        </div>

        {/* Навигация */}
        <nav className="flex items-center space-x-6 text-[#002B41] bg-[#e8f0fe] rounded-[20px] px-6 py-3">
          <ul className="flex items-center space-x-6">
            <li><a href="#" className="bg-[#0d3b57] text-white rounded-full px-5 py-2">Главная</a></li>
            <li><a href="#" className="hover:text-blue-500">О нас</a></li>
            <li><a href="#" className="hover:text-blue-500">Курсы</a></li>
            <li><a href="#" className="hover:text-blue-500">Тарифы</a></li>
            <li><a href="#" className="hover:text-blue-500">Акции</a></li>
            <li><a href="#" className="hover:text-blue-500">Запись</a></li>
            <li><a href="#" className="hover:text-blue-500">Контакты</a></li>
          </ul>
        </nav>
        {/* Социальные иконки и телефон */}
        <div className="flex items-center space-x-2 text-[#002B41]">
          <Image
              src="/images/иконки.png"
              alt="Лого"
              width={82}
              height={45}
              className=""
          />
          <span>+7 (916) 594-93-53</span>
        </div>
        {/* Личный кабинет */}

        <button
            className="bg-[#0d3b57] text-white px-9 py-3 rounded-full inline-flex items-center gap-2 cursor-pointer">
          Подробнее
          <Image
              src="/images/ar.png"
              alt="Лого"
              width={16}
              height={15}
              className=""
          />
        </button>

      </div>
    </header>
  );
};

export default Header;
