import React from "react";
import Image from "next/image";

const Footer = () => {
  return(
      <div
          style={{
              backgroundImage: "url('/images/fon.png')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              width: '1392px',
              height: '400px',
              position: 'relative'
          }}
      >
          <footer>
              <div className="max-w-6xl mx-auto mb-8">
                  <div className="flex flex-col md:flex-row justify-between gap-8">
                      {/* Контакты */}
                      <div className="flex-1 min-w-[250px]">
                          <h3 className="text-lg font-bold mb-5 text-black mt-20">Контакты</h3>
                          <ul className="text-[#385462] space-y-3">
                              <li>
                                  <a href="tel:79106949053" className="text-sm hover:text-blue-600 transition-colors">
                                      17 (910) 694-90-53
                                  </a>
                              </li>
                              <li>
                                  <a href="mailto:SurfCocommence@yandex.ru"
                                     className="text-sm hover:text-blue-600 transition-colors">
                                      SurfCocommence@yandex.ru
                                  </a>
                              </li>
                              <li className="text-sm">г. Москва, ул. Черновская 14</li>
                              <li className="text-sm">Роботовые с 8:00-22:00</li>
                          </ul>
                      </div>

                      {/* Для клиентов */}
                      <div className="flex-1 min-w-[250px]">
                          <h3 className="text-lg font-bold mb-5 text-black mt-20">Для клиентов</h3>
                          <nav>
                              <ul className="space-y-2 text-[#385462]">
                                  {['О нас', 'Награды', 'Тарифы', 'Акции', 'Контакты'].map((item) => (
                                      <li key={item}>
                                          <a href="#" className="text-sm hover:text-blue-600 transition-colors">
                                              {item}
                                          </a>
                                      </li>
                                  ))}
                              </ul>
                          </nav>
                      </div>
                  </div>
              </div>

              {/* Разделитель */}
              <div className="max-w-6xl mx-auto mb-6 border-t border-gray-300"></div>

              {/* Нижняя часть */}
              <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
                  <div className="text-sm text-gray-600">
                      © SurfTurinCo, 2023
                  </div>
                  <div className="flex flex-col md:flex-row gap-6 md:gap-8">
                      <a href="#" className="text-sm text-gray-600 hover:text-gray-800 transition-colors">
                          Публичная оферта
                      </a>
                  </div>
                  <div className="">
                      <a href="#" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">
                                Политика конфиденциальности
                      </a>
                      </div>
              </div>
          </footer>
      </div>
  );
};

export default Footer;