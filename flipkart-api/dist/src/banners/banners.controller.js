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
exports.BannersController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../common/guards/jwt-auth.guard");
const banners_service_1 = require("./banners.service");
const create_hero_banner_dto_1 = require("./dto/create-hero-banner.dto");
const update_hero_banner_dto_1 = require("./dto/update-hero-banner.dto");
let BannersController = class BannersController {
    bannersService;
    constructor(bannersService) {
        this.bannersService = bannersService;
    }
    findActive() {
        return this.bannersService.findActive();
    }
    findAll() {
        return this.bannersService.findAll();
    }
    findOne(id) {
        return this.bannersService.findOne(id);
    }
    create(dto) {
        return this.bannersService.create(dto);
    }
    update(id, dto) {
        return this.bannersService.update(id, dto);
    }
    remove(id) {
        return this.bannersService.remove(id);
    }
};
exports.BannersController = BannersController;
__decorate([
    (0, common_1.Get)('hero'),
    (0, swagger_1.ApiTags)('banners'),
    (0, swagger_1.ApiOperation)({ summary: 'List active hero banners for the storefront' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Array of active hero banners ordered by sortOrder' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], BannersController.prototype, "findActive", null);
__decorate([
    (0, common_1.Get)('hero/all'),
    (0, swagger_1.ApiTags)('admin-banners'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: '[Admin] List all hero banners' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Array of all hero banners' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], BannersController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)('hero/:id'),
    (0, swagger_1.ApiTags)('admin-banners'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: '[Admin] Get a single hero banner by ID' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Hero banner object' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Hero banner not found' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], BannersController.prototype, "findOne", null);
__decorate([
    (0, common_1.Post)('hero'),
    (0, swagger_1.ApiTags)('admin-banners'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: '[Admin] Create a hero banner' }),
    (0, swagger_1.ApiResponse)({ status: 201, description: 'Hero banner created' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_hero_banner_dto_1.CreateHeroBannerDto]),
    __metadata("design:returntype", void 0)
], BannersController.prototype, "create", null);
__decorate([
    (0, common_1.Put)('hero/:id'),
    (0, swagger_1.ApiTags)('admin-banners'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: '[Admin] Update a hero banner' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Hero banner updated' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Hero banner not found' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, update_hero_banner_dto_1.UpdateHeroBannerDto]),
    __metadata("design:returntype", void 0)
], BannersController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)('hero/:id'),
    (0, swagger_1.ApiTags)('admin-banners'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: '[Admin] Delete a hero banner' }),
    (0, swagger_1.ApiResponse)({ status: 200, description: 'Hero banner deleted' }),
    (0, swagger_1.ApiResponse)({ status: 404, description: 'Hero banner not found' }),
    __param(0, (0, common_1.Param)('id', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], BannersController.prototype, "remove", null);
exports.BannersController = BannersController = __decorate([
    (0, common_1.Controller)('banners'),
    __metadata("design:paramtypes", [banners_service_1.BannersService])
], BannersController);
//# sourceMappingURL=banners.controller.js.map