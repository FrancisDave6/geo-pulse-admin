import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\SensorManagementController::store
 * @see app/Http/Controllers/SensorManagementController.php:19
 * @route '/sensors/{sensor}/components'
 */
export const store = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/sensors/{sensor}/components',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\SensorManagementController::store
 * @see app/Http/Controllers/SensorManagementController.php:19
 * @route '/sensors/{sensor}/components'
 */
store.url = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return store.definition.url
            .replace('{sensor}', parsedArgs.sensor.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SensorManagementController::store
 * @see app/Http/Controllers/SensorManagementController.php:19
 * @route '/sensors/{sensor}/components'
 */
store.post = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\SensorManagementController::store
 * @see app/Http/Controllers/SensorManagementController.php:19
 * @route '/sensors/{sensor}/components'
 */
    const storeForm = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\SensorManagementController::store
 * @see app/Http/Controllers/SensorManagementController.php:19
 * @route '/sensors/{sensor}/components'
 */
        storeForm.post = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(args, options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\SensorManagementController::replace
 * @see app/Http/Controllers/SensorManagementController.php:56
 * @route '/sensors/{sensor}/components/{component}/replace'
 */
export const replace = (args: { sensor: number | { id: number }, component: string | number | { id: string | number } } | [sensor: number | { id: number }, component: string | number | { id: string | number } ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: replace.url(args, options),
    method: 'post',
})

replace.definition = {
    methods: ["post"],
    url: '/sensors/{sensor}/components/{component}/replace',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\SensorManagementController::replace
 * @see app/Http/Controllers/SensorManagementController.php:56
 * @route '/sensors/{sensor}/components/{component}/replace'
 */
replace.url = (args: { sensor: number | { id: number }, component: string | number | { id: string | number } } | [sensor: number | { id: number }, component: string | number | { id: string | number } ], options?: RouteQueryOptions) => {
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

    return replace.definition.url
            .replace('{sensor}', parsedArgs.sensor.toString())
            .replace('{component}', parsedArgs.component.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SensorManagementController::replace
 * @see app/Http/Controllers/SensorManagementController.php:56
 * @route '/sensors/{sensor}/components/{component}/replace'
 */
replace.post = (args: { sensor: number | { id: number }, component: string | number | { id: string | number } } | [sensor: number | { id: number }, component: string | number | { id: string | number } ], options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: replace.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\SensorManagementController::replace
 * @see app/Http/Controllers/SensorManagementController.php:56
 * @route '/sensors/{sensor}/components/{component}/replace'
 */
    const replaceForm = (args: { sensor: number | { id: number }, component: string | number | { id: string | number } } | [sensor: number | { id: number }, component: string | number | { id: string | number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: replace.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\SensorManagementController::replace
 * @see app/Http/Controllers/SensorManagementController.php:56
 * @route '/sensors/{sensor}/components/{component}/replace'
 */
        replaceForm.post = (args: { sensor: number | { id: number }, component: string | number | { id: string | number } } | [sensor: number | { id: number }, component: string | number | { id: string | number } ], options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: replace.url(args, options),
            method: 'post',
        })
    
    replace.form = replaceForm
const components = {
    store: Object.assign(store, store),
replace: Object.assign(replace, replace),
}

export default components