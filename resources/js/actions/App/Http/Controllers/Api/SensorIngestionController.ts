import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Api\SensorIngestionController::store
 * @see app/Http/Controllers/Api/SensorIngestionController.php:21
 * @route '/api/v1/sensors/{sensorCode}/readings'
 */
export const store = (args: { sensorCode: string | number } | [sensorCode: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/api/v1/sensors/{sensorCode}/readings',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Api\SensorIngestionController::store
 * @see app/Http/Controllers/Api/SensorIngestionController.php:21
 * @route '/api/v1/sensors/{sensorCode}/readings'
 */
store.url = (args: { sensorCode: string | number } | [sensorCode: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sensorCode: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    sensorCode: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        sensorCode: args.sensorCode,
                }

    return store.definition.url
            .replace('{sensorCode}', parsedArgs.sensorCode.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Api\SensorIngestionController::store
 * @see app/Http/Controllers/Api/SensorIngestionController.php:21
 * @route '/api/v1/sensors/{sensorCode}/readings'
 */
store.post = (args: { sensorCode: string | number } | [sensorCode: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Api\SensorIngestionController::store
 * @see app/Http/Controllers/Api/SensorIngestionController.php:21
 * @route '/api/v1/sensors/{sensorCode}/readings'
 */
    const storeForm = (args: { sensorCode: string | number } | [sensorCode: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Api\SensorIngestionController::store
 * @see app/Http/Controllers/Api/SensorIngestionController.php:21
 * @route '/api/v1/sensors/{sensorCode}/readings'
 */
        storeForm.post = (args: { sensorCode: string | number } | [sensorCode: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(args, options),
            method: 'post',
        })
    
    store.form = storeForm
const SensorIngestionController = { store }

export default SensorIngestionController