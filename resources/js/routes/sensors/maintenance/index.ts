import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\SensorManagementController::store
 * @see app/Http/Controllers/SensorManagementController.php:199
 * @route '/sensors/{sensor}/maintenance-records'
 */
export const store = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/sensors/{sensor}/maintenance-records',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\SensorManagementController::store
 * @see app/Http/Controllers/SensorManagementController.php:199
 * @route '/sensors/{sensor}/maintenance-records'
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
 * @see app/Http/Controllers/SensorManagementController.php:199
 * @route '/sensors/{sensor}/maintenance-records'
 */
store.post = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\SensorManagementController::store
 * @see app/Http/Controllers/SensorManagementController.php:199
 * @route '/sensors/{sensor}/maintenance-records'
 */
    const storeForm = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\SensorManagementController::store
 * @see app/Http/Controllers/SensorManagementController.php:199
 * @route '/sensors/{sensor}/maintenance-records'
 */
        storeForm.post = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(args, options),
            method: 'post',
        })
    
    store.form = storeForm
const maintenance = {
    store: Object.assign(store, store),
}

export default maintenance