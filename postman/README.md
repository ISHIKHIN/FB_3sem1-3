# Беседина Виктория ЭФБО-04-24
# Тестирование API в Postman

## Часть 1: Тестирование своего API

### Запрос 1: GET всех товаров
- **Метод**: GET
- **URL**: http://localhost:3000/api/products
- **Скриншот**: ![get_products.png](screenshots/get_products.png)

### Запрос 2: GET один товар
- **Метод**: GET
- **URL**: http://localhost:3000/api/products/{id}
- **Скриншот**: ![get_product.png](screenshots/get_product.png)

### Запрос 3: POST новый товар
- **Метод**: POST
- **URL**: http://localhost:3000/api/products
- **Body** (raw JSON):
```json
{
  "id": 53253252,
  "name": "Кот Какой-та",
  "price": 1234567890,
  "image": "/images/default.jpg",
  "description": "Да"
}
```
- **Скриншоты**: ![post_product.png](screenshots/post_product.png)
- ![post_product.png](screenshots/post1_product.png)

## Часть 2: Тестирование стороннего API

### Запрос 1: GET Текущая погода в Москве
- **Метод**: GET
- **URL**: https://api.weatherstack.com/current
- **params**: {query=Moscow}
- **Скриншот**: ![get1_current.png](screenshots/get1_current.png)

### Запрос 2: GET Текущая погода в Сингапуре
- **Метод**: GET
- **URL**: https://api.weatherstack.com/current
- **params**: {query=Singapore}
- **Скриншот**: ![get2_current.png](screenshots/get2_current.png)

### Запрос 3: Прогноз погоды в Москве
- **Метод**: GET
- **URL**: https://api.weatherstack.com/current
- **params**: {query=Moscow})
- **Скриншот**: ![get1_forecast.png](screenshots/get1_forecast.png)

### Запрос 4: Прогноз погоды в Сингапуре
- **Метод**: GET
- **URL**: https://api.weatherstack.com/current
- **params**: {query=Singapore})
- **Скриншот**: ![get2_forecast.png](screenshots/get2_forecast.png)

### Запрос 5: GET Прогноз погоды в Москве с периодом в 5 часов
- **Метод**: GET
- **URL**: https://api.weatherstack.com/current
- **params**: {query=Singapore})
- **Скриншот**: ![get3_forecast.png](screenshots/get3_forecast.png)
