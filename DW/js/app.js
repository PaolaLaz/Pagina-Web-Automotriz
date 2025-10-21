(function(){

// Inicialización de la aplicación AngularJS
var app = angular.module('ScottMotorsApp', []);

// Controlador para la página de mantenimiento
app.controller('MaintenanceController', ['$scope', function($scope) {
    // Lista de automóviles inicial
    $scope.cars = [
        { id: 1, brand: 'Ford', model: 'Mustang', year: 2022, color: 'Rojo', price: 40000, foto: 'img/Mustang.jpg' },
        { id: 2, brand: 'Chevrolet', model: 'Camaro', year: 2021, color: 'Azul', price: 45000, foto: 'img/camaro.webp' },
        { id: 3, brand: 'Toyota', model: 'Corolla', year: 2020, color: 'Rojo', price: 20000, foto: 'img/corolla.webp' },
        { id: 4, brand: 'Honda', model: 'Civic', year: 2021, color: 'Azul', price: 22000, foto: 'img/Civic.png' },
        { id: 5, brand: 'Lamborghini', model: 'Huracán EVO', year: 2023, color: 'Naranja Metálico', price: 28000, foto: 'img/huracan.jpg' },
        { id: 6, brand: 'Jaguar', model: 'XJ', year: 2022, color: 'Blanco Nacarado', price: 86000, foto: 'img/xj.jpg' },
        { id: 7, brand: 'Audi', model: 'A8', year: 2024, color: 'Gris Metalizado', price: 10000, foto: 'img/a8.png' },
        { id: 8, brand: 'Toyota', model: 'Century', year: 2024, color: 'Negro Clásico', price: 170000, foto: 'img/century.jpg' },
        { id: 9, brand: 'Chevrolet', model: 'Corvette Z06', year: 2024, color: 'Negro Clásico', price: 106695, foto: 'img/corvette.jpg' },
        { id: 10, brand: 'Honda', model: 'Accord Touring Híbrido', year: 2024, color: 'Gris Titanio', price: 38000, foto: 'img/accord.webp' },
    ];
    
    // Generar listas únicas para las marcas y años
    $scope.uniqueBrands = [...new Set($scope.cars.map(car => car.brand))];
    $scope.uniqueYears = [...new Set($scope.cars.map(car => car.year))];

    // Filtros seleccionados
    $scope.selectedBrand = '';
    $scope.selectedYear = '';

    // Función para filtrar los automóviles según los criterios seleccionados
    $scope.filteredCars = function () {
        return $scope.cars.filter(car => {
            return (
                (!$scope.selectedBrand || car.brand === $scope.selectedBrand) &&
                (!$scope.selectedYear || car.year === parseInt($scope.selectedYear))
            );
        });  
    };


    //DATOS DE CONTROLADOR PARA INCLUIR NG-SHOW EN PÁGINA DE CONTACTO 
    $scope.formSubmitted = false;
    $scope.submitForm = function () {
    $scope.formSubmitted = true;
};

    //DATOS DE CONTROLADOR PARA INCUIR NG-REPEAT EN PÁGINA DE INICIO
    $scope.destacados = [
        { img: 'img/po.png', title: 'P O T E N C I A', link: 'Un lugar donde arreglar' },
        { img: 'img/se.png', title: 'S E G U R I D A D', link: 'Confiar en el proceso' },
        { img: 'img/es.png', title: 'E S T A B I L I D A D', link: 'Al cual regresar' }
    ];

    //VARIABLE PARA SER USADA POR EL NG-INCLUDE, DESDE EL INDEX
    $scope.rutaInclude = "include/footer.html";

}]);

 //CONTROLADOR USADO PARA EL FORMULARIO DE CONTACTO
app.controller('ContactController', ['$scope', function($scope){
    //DATOS DE CONTROLADOR PARA INCLUIR NG-OPTION EN PÁGINA DE CONTACTO
   $scope.motivos = [
    {id:"1", opcion:"Soporte Técnico"},
    {id:"2", opcion:"Información de Productos"},
    {id:"3", opcion:"Quejas y Sugerencias"}
   ];

   
   const form = document.getElementById('myForm');

  form.addEventListener('submit', (event) => {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();

    if (!name || !email || !phone) {
      event.preventDefault(); // Evita que se envíe el formulario
      alert('Por favor, completa todos los campos.');
    }else(
        $scope.enviado = function(){
            $scope.Enviado=true;
        }
    )
    
  });
   
}]);

})();