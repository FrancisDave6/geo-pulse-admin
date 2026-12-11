import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\SensorManagementController::storeComponent
 * @see app/Http/Controllers/SensorManagementController.php:19
 * @route '/sensors/{sensor}/components'
 */
export const storeComponent = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeComponent.url(args, options),
    method: 'post',
})

storeComponent.definition = {
    methods: ["post"],
    url: '/sensors/{sensor}/components',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\SensorManagementController::storeComponent
 * @see app/Http/Controllers/SensorManagementController.php:19
 * @route '/sensors/{sensor}/components'
 */
storeComponent.url = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sensor: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { sensor: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    sensor: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        sensor: typeof args.sensor === 'object'
                ? args.sensor.id
                : args.sensor,
                }

    return storeComponent.definition.url
            .replace('{sensor}', parsedArgs.sensor.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SensorManagementController::storeComponent
 * @see app/Http/Controllers/SensorManagementController.php:19
 * @route '/sensors/{sensor}/components'
 */
storeComponent.post = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeComponent.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\SensorManagementController::storeComponent
 * @see app/Http/Controllers/SensorManagementController.php:19
 * @route '/sensors/{sensor}/components'
 */
    const storeComponentForm = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeComponent.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\SensorManagementController::storeComponent
 * @see app/Http/Controllers/SensorManagementController.php:19
 * @route '/sensors/{sensor}/components'
 */
        storeComponentForm.post = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeComponent.url(args, options),
            method: 'post',
        })
    
    storeComponent.form = storeComponentForm
/**
* @see \App\Http\Controllers\SensorManagementController::replaceComponent
 * @see app/Http/Controllers/SensorManagementController.php:56
 * @route '/sensors/{sensor}/components/{component}/replace'
 */
export const replaceComponent = (args: { sensor: number | { id: number }, component: string | number | { id: string | number } } | [sensor: number | { id: number }, component: string | number | { id: string | number } ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: replaceComponent.url(args, options),
    method: 'post',
})

replaceComponent.definition = {
    methods: ["post"],
    url: '/sensors/{sensor}/components/{component}/replace',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\SensorManagementController::replaceComponent
 * @see app/Http/Controllers/SensorManagementController.php:56
 * @route '/sensors/{sensor}/components/{component}/replace'
 */
replaceComponent.url = (args: { sensor: number | { id: number }, component: string | number | { id: string | number } } | [sensor: number | { id: number }, component: string | number | { id: string | number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    sensor: args[0],
                    component: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        sensor: typeof args.sensor === 'object'
                ? args.sensor.id
                : args.sensor,
                                component: typeof args.component === 'object'
                ? args.component.id
                : args.component,
                }

    return replaceComponent.definition.url
            .replace('{sensor}', parsedArgs.sensor.toString())
            .replace('{component}', parsedArgs.component.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SensorManagementController::replaceComponent
 * @see app/Http/Controllers/SensorManagementController.php:56
 * @route '/sensors/{sensor}/components/{component}/replace'
 */
replaceComponent.post = (args: { sensor: number | { id: number }, component: string | number | { id: string | number } } | [sensor: number | { id: number }, component: string | number | { id: string | number } ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: replaceComponent.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\SensorManagementController::replaceComponent
 * @see app/Http/Controllers/SensorManagementController.php:56
 * @route '/sensors/{sensor}/components/{component}/replace'
 */
    const replaceComponentForm = (args: { sensor: number | { id: number }, component: string | number | { id: string | number } } | [sensor: number | { id: number }, component: string | number | { id: string | number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: replaceComponent.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\SensorManagementController::replaceComponent
 * @see app/Http/Controllers/SensorManagementController.php:56
 * @route '/sensors/{sensor}/components/{component}/replace'
 */
        replaceComponentForm.post = (args: { sensor: number | { id: number }, component: string | number | { id: string | number } } | [sensor: number | { id: number }, component: string | number | { id: string | number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: replaceComponent.url(args, options),
            method: 'post',
        })
    
    replaceComponent.form = replaceComponentForm
/**
* @see \App\Http\Controllers\SensorManagementController::storeCalibration
 * @see app/Http/Controllers/SensorManagementController.php:106
 * @route '/sensors/{sensor}/calibrations'
 */
export const storeCalibration = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeCalibration.url(args, options),
    method: 'post',
})

storeCalibration.definition = {
    methods: ["post"],
    url: '/sensors/{sensor}/calibrations',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\SensorManagementController::storeCalibration
 * @see app/Http/Controllers/SensorManagementController.php:106
 * @route '/sensors/{sensor}/calibrations'
 */
storeCalibration.url = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sensor: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { sensor: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    sensor: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        sensor: typeof args.sensor === 'object'
                ? args.sensor.id
                : args.sensor,
                }

    return storeCalibration.definition.url
            .replace('{sensor}', parsedArgs.sensor.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SensorManagementController::storeCalibration
 * @see app/Http/Controllers/SensorManagementController.php:106
 * @route '/sensors/{sensor}/calibrations'
 */
storeCalibration.post = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeCalibration.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\SensorManagementController::storeCalibration
 * @see app/Http/Controllers/SensorManagementController.php:106
 * @route '/sensors/{sensor}/calibrations'
 */
    const storeCalibrationForm = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeCalibration.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\SensorManagementController::storeCalibration
 * @see app/Http/Controllers/SensorManagementController.php:106
 * @route '/sensors/{sensor}/calibrations'
 */
        storeCalibrationForm.post = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeCalibration.url(args, options),
            method: 'post',
        })
    
    storeCalibration.form = storeCalibrationForm
/**
* @see \App\Http\Controllers\SensorManagementController::storeVerification
 * @see app/Http/Controllers/SensorManagementController.php:150
 * @route '/sensors/{sensor}/accuracy-verifications'
 */
export const storeVerification = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeVerification.url(args, options),
    method: 'post',
})

storeVerification.definition = {
    methods: ["post"],
    url: '/sensors/{sensor}/accuracy-verifications',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\SensorManagementController::storeVerification
 * @see app/Http/Controllers/SensorManagementController.php:150
 * @route '/sensors/{sensor}/accuracy-verifications'
 */
storeVerification.url = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sensor: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { sensor: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    sensor: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        sensor: typeof args.sensor === 'object'
                ? args.sensor.id
                : args.sensor,
                }

    return storeVerification.definition.url
            .replace('{sensor}', parsedArgs.sensor.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SensorManagementController::storeVerification
 * @see app/Http/Controllers/SensorManagementController.php:150
 * @route '/sensors/{sensor}/accuracy-verifications'
 */
storeVerification.post = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeVerification.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\SensorManagementController::storeVerification
 * @see app/Http/Controllers/SensorManagementController.php:150
 * @route '/sensors/{sensor}/accuracy-verifications'
 */
    const storeVerificationForm = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeVerification.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\SensorManagementController::storeVerification
 * @see app/Http/Controllers/SensorManagementController.php:150
 * @route '/sensors/{sensor}/accuracy-verifications'
 */
        storeVerificationForm.post = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeVerification.url(args, options),
            method: 'post',
        })
    
    storeVerification.form = storeVerificationForm
/**
* @see \App\Http\Controllers\SensorManagementController::storeMaintenance
 * @see app/Http/Controllers/SensorManagementController.php:199
 * @route '/sensors/{sensor}/maintenance-records'
 */
export const storeMaintenance = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeMaintenance.url(args, options),
    method: 'post',
})

storeMaintenance.definition = {
    methods: ["post"],
    url: '/sensors/{sensor}/maintenance-records',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\SensorManagementController::storeMaintenance
 * @see app/Http/Controllers/SensorManagementController.php:199
 * @route '/sensors/{sensor}/maintenance-records'
 */
storeMaintenance.url = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sensor: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { sensor: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    sensor: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        sensor: typeof args.sensor === 'object'
                ? args.sensor.id
                : args.sensor,
                }

    return storeMaintenance.definition.url
            .replace('{sensor}', parsedArgs.sensor.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SensorManagementController::storeMaintenance
 * @see app/Http/Controllers/SensorManagementController.php:199
 * @route '/sensors/{sensor}/maintenance-records'
 */
storeMaintenance.post = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeMaintenance.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\SensorManagementController::storeMaintenance
 * @see app/Http/Controllers/SensorManagementController.php:199
 * @route '/sensors/{sensor}/maintenance-records'
 */
    const storeMaintenanceForm = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeMaintenance.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\SensorManagementController::storeMaintenance
 * @see app/Http/Controllers/SensorManagementController.php:199
 * @route '/sensors/{sensor}/maintenance-records'
 */
        storeMaintenanceForm.post = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeMaintenance.url(args, options),
            method: 'post',
        })
    
    storeMaintenance.form = storeMaintenanceForm
const SensorManagementController = { storeComponent, replaceComponent, storeCalibration, storeVerification, storeMaintenance }

export default SensorManagementController