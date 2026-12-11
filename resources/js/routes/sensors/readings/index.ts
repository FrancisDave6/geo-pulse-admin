import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\SensorReadingController::exportMethod
 * @see app/Http/Controllers/SensorReadingController.php:110
 * @route '/sensors/{sensor}/readings/export'
 */
export const exportMethod = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportMethod.url(args, options),
    method: 'get',
})

exportMethod.definition = {
    methods: ["get","head"],
    url: '/sensors/{sensor}/readings/export',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\SensorReadingController::exportMethod
 * @see app/Http/Controllers/SensorReadingController.php:110
 * @route '/sensors/{sensor}/readings/export'
 */
exportMethod.url = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return exportMethod.definition.url
            .replace('{sensor}', parsedArgs.sensor.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SensorReadingController::exportMethod
 * @see app/Http/Controllers/SensorReadingController.php:110
 * @route '/sensors/{sensor}/readings/export'
 */
exportMethod.get = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportMethod.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\SensorReadingController::exportMethod
 * @see app/Http/Controllers/SensorReadingController.php:110
 * @route '/sensors/{sensor}/readings/export'
 */
exportMethod.head = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: exportMethod.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\SensorReadingController::exportMethod
 * @see app/Http/Controllers/SensorReadingController.php:110
 * @route '/sensors/{sensor}/readings/export'
 */
    const exportMethodForm = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: exportMethod.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\SensorReadingController::exportMethod
 * @see app/Http/Controllers/SensorReadingController.php:110
 * @route '/sensors/{sensor}/readings/export'
 */
        exportMethodForm.get = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportMethod.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\SensorReadingController::exportMethod
 * @see app/Http/Controllers/SensorReadingController.php:110
 * @route '/sensors/{sensor}/readings/export'
 */
        exportMethodForm.head = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportMethod.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    exportMethod.form = exportMethodForm
const readings = {
    export: Object.assign(exportMethod, exportMethod),
}

export default readings