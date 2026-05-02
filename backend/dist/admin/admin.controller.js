"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminController = void 0;
const common_1 = require("@nestjs/common");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../common/guards/roles.guard");
const roles_decorator_1 = require("../common/decorators/roles.decorator");
const users_service_1 = require("../users/users.service");
const bookings_service_1 = require("../bookings/bookings.service");
const cars_service_1 = require("../cars/cars.service");
const mongoose_1 = require("@nestjs/mongoose");
const car_schema_1 = require("../cars/schemas/car.schema");
const mongoose_2 = require("mongoose");
let AdminController = class AdminController {
    usersService;
    bookingsService;
    carsService;
    carModel;
    constructor(usersService, bookingsService, carsService, carModel) {
        this.usersService = usersService;
        this.bookingsService = bookingsService;
        this.carsService = carsService;
        this.carModel = carModel;
    }
    async getStats() {
        const [users, bookingStats, totalCars, availableCars] = await Promise.all([
            this.usersService.findAll(),
            this.bookingsService.getStats(),
            this.carModel.countDocuments(),
            this.carModel.countDocuments({ isAvailable: true }),
        ]);
        return {
            totalUsers: users.length,
            totalCars,
            availableCars,
            ...bookingStats,
        };
    }
    getAllUsers() {
        return this.usersService.findAll();
    }
    getAllBookings() {
        return this.bookingsService.findAll();
    }
};
exports.AdminController = AdminController;
__decorate([
    (0, common_1.Get)('stats'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AdminController.prototype, "getStats", null);
__decorate([
    (0, common_1.Get)('users'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getAllUsers", null);
__decorate([
    (0, common_1.Get)('bookings'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AdminController.prototype, "getAllBookings", null);
exports.AdminController = AdminController = __decorate([
    (0, common_1.Controller)('admin'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('admin'),
    __param(3, (0, mongoose_1.InjectModel)(car_schema_1.Car.name)),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        bookings_service_1.BookingsService,
        cars_service_1.CarsService,
        mongoose_2.Model])
], AdminController);
//# sourceMappingURL=admin.controller.js.map