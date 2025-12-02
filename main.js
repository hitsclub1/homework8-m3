// Задание 1: Создание класса Person
class Person {
  constructor(name, surname) {
    this.name = name;
    this.surname = surname;
  }

  /**
   * Выводит имя и фамилию в консоль.
   */
  print() {
    console.log(`[Person] Имя: ${this.name}, Фамилия: ${this.surname}`);
  }
}

// Задание 2: Создание класса User, наследующего от Person
class User extends Person {
  // Приватное поле для хранения пароля
  #password; 

  constructor(name, surname, password) {
    // Вызов конструктора родительского класса Person
    super(name, surname); 
    this.#password = password;
  }

  /**
   * Переопределенный метод print. 
   * Запрашивает пароль у пользователя перед выводом данных.
   */
  print() {
    // Используем prompt для запроса пароля у пользователя
    const enteredPassword = prompt(`Введите пароль для пользователя ${this.name} ${this.surname}:`);

    if (enteredPassword === this.#password) {
      console.log(`[User] --- Авторизация успешна для ${this.name} ---`);
      
      // Вызываем родительский метод print для вывода имени и фамилии
      super.print(); 
    } else {
      console.error(`[User] !!! Ошибка авторизации: Неверный пароль введен для ${this.name} ${this.surname}. !!!`);
    }
  }
}

// Функция для запуска демонстрации при нажатии кнопки
function runDemo() {
    console.clear();
    console.log("======================================");
    console.log("НАЧАЛО ДЕМОНСТРАЦИИ КЛАССОВ");
    console.log("======================================");

    // 1. Создание объектов
    const person1 = new Person("Алексей", "Иванов");
    const user1 = new User("Мария", "Смирнова", "secure123");
    const user2 = new User("Дмитрий", "Козлов", "adminpass");

    // 2. Демонстрация Person (простой вывод)
    console.log("\n--- Тест Класса Person ---");
    person1.print();

    // 3. Демонстрация User (требуется ввод пароля)
    console.log("\n--- Тест Класса User (Успешный вход) ---");
    // Введите 'secure123' во всплывающем окне
    user1.print(); 

    console.log("\n--- Тест Класса User (Неудачный вход) ---");
    // Введите что-нибудь кроме 'adminpass' во всплывающем окне
    user2.print(); 
    
    console.log("\n======================================");
    console.log("КОНЕЦ ДЕМОНСТРАЦИИ");
    console.log("======================================");
}

// Добавляем обработчик события для кнопки
document.getElementById('runButton').addEventListener('click', runDemo);